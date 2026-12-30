"""A ponte com o navegador: um servidor local mostra a prévia, e um navegador escondido confere a página.

Quem confere precisa ser um navegador de verdade, porque o que se mede é a página pronta. Ele é o Chrome, o Chromium ou o
Firefox da máquina, sem janela e com um perfil temporário. Se não houver nenhum, quem confere é a aba da prévia.
"""

import json
import mimetypes
import os
import shutil
import signal
import subprocess
import tempfile
import threading
import time
import webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

PASTA = Path(__file__).resolve().parent / "navegador"
ENDERECO = "127.0.0.1"
PORTA = 4870  # sempre a mesma, para a aba aberta voltar a funcionar quando o programa é aberto de novo
COMO_O_CHROME = ("google-chrome", "google-chrome-stable", "chromium", "chromium-browser", "brave-browser", "microsoft-edge")
MAIOR_RESULTADO = 5_000_000

ESPERA_DO_PEDIDO = 5  # segundos que uma página espera por algo novo antes de perguntar de novo
SUMIU = 8  # sem perguntar por esse tempo, a página foi fechada
ABERTURA = 15  # o máximo que o navegador escondido leva para abrir
RESPOSTA = 9  # a página desiste sozinha em 5; passar disto é o navegador inteiro travado

TRAVOU = {
    "passou": False,
    "titulo": "A página travou o navegador",
    "saida": "",
    "erros": [],
    "conferencias": [],
    "avisos": [],
    "explicacao": "Alguma coisa roda sem parar, e precisei abrir outro navegador. Procure um laço que não termina.",
}


class Navegador:
    def __init__(self, porta=PORTA):
        self._mudou = threading.Condition()
        self._versao = 0
        self._pedido = None
        self._resultado = None
        self._vistos = {}  # quando cada página perguntou pela última vez
        self._processo = None
        self._perfil = None
        try:
            self._servidor = Servidor((ENDERECO, porta), Pedido)
        except OSError:  # outro weblings já está aberto
            self._servidor = Servidor((ENDERECO, 0), Pedido)
        self._servidor.navegador = self
        self.endereco = f"http://{ENDERECO}:{self._servidor.server_port}/"

    def __enter__(self):
        threading.Thread(target=self._servidor.serve_forever, daemon=True).start()
        self._abrir_escondido()
        return self

    def __exit__(self, *_):
        self._fechar_escondido()
        self._servidor.shutdown()
        self._servidor.server_close()

    # O que o terminal usa.

    def avaliar(self, exercicio, arquivos):
        """O resultado da conferência, ou None se não há um navegador que confira."""
        with self._mudou:
            self._versao += 1
            self._resultado = None
            self._pedido = {
                "versao": self._versao,
                "numero": exercicio.numero,
                "titulo": exercicio.titulo,
                "arquivos": arquivos,
                "conferencia": exercicio.conferencia,
            }
            self._mudou.notify_all()

            limite = time.monotonic() + ABERTURA
            while self._resultado is None and time.monotonic() < limite and not self._ligado("escondido"):
                if not self._abrindo() and not self._ligado("previa"):
                    return None
                self._mudou.wait(0.1)
            if self._mudou.wait_for(lambda: self._resultado is not None, RESPOSTA):
                return self._resultado
            if not self._ligado("escondido") and not self._abrindo():
                return None
        self._fechar_escondido()
        self._abrir_escondido()
        return TRAVOU

    def resultado(self):
        with self._mudou:
            return self._resultado

    def abrir_previa(self):
        """Devolve o que dizer ao aluno."""
        # O navegador pode escrever no terminal, e isso estragaria a tela.
        comando = shutil.which("xdg-open")
        if comando:
            subprocess.Popen([comando, self.endereco], stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True)
        elif not webbrowser.open(self.endereco):
            return f"Não consegui abrir o navegador. O endereço é {self.endereco}"
        return "Abri a prévia no navegador. Ela muda sozinha a cada vez que você salva."

    # O que as páginas usam.

    def esperar_pedido(self, depois, papel):
        with self._mudou:
            self._vistos[papel] = time.monotonic()
            self._mudou.notify_all()
            self._mudou.wait_for(lambda: self._pedido and self._versao != depois, ESPERA_DO_PEDIDO)
            self._vistos[papel] = time.monotonic()
            if not self._pedido or self._versao == depois:
                return {}
            # A aba só confere quando não há outro: escondida atrás do editor, ela seria lenta demais.
            return {**self._pedido, "conferir": papel == "escondido" or not (self._ligado("escondido") or self._abrindo())}

    def receber(self, versao, resultado):
        with self._mudou:
            if versao == self._versao and self._resultado is None:
                self._resultado = resultado
                self._mudou.notify_all()

    def _ligado(self, papel):
        return time.monotonic() - self._vistos.get(papel, -SUMIU) < SUMIU

    # O navegador escondido.

    def _abrindo(self):
        return self._processo is not None and self._processo.poll() is None and "escondido" not in self._vistos

    def _abrir_escondido(self):
        self._vistos.pop("escondido", None)
        chrome = next(filter(None, map(shutil.which, COMO_O_CHROME)), None)
        firefox = shutil.which("firefox")
        if os.environ.get("WEBLINGS_NAVEGADOR") == "firefox" and firefox:  # para validar o curso nos dois
            chrome = None
        if not chrome and not firefox:
            return
        self._perfil = tempfile.mkdtemp(prefix="weblings-")
        pagina = f"{self.endereco}?escondido"
        if chrome:
            opcoes = ["--headless=new", "--no-first-run", "--no-default-browser-check", "--disable-extensions", "--disable-sync", "--disable-background-networking", "--mute-audio"]
            comando = [chrome, *opcoes, f"--user-data-dir={self._perfil}", pagina]
        else:
            comando = [firefox, "--headless", "--no-remote", "--profile", self._perfil, pagina]
        if morrer_junto := shutil.which("setpriv"):  # se o weblings for morto à força, o navegador não fica para trás
            comando = [morrer_junto, "--pdeathsig", "TERM", *comando]
        self._processo = subprocess.Popen(comando, stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True)

    def _fechar_escondido(self):
        if self._processo and self._processo.poll() is None:
            self._processo.terminate()
            limite = time.monotonic() + 1
            while time.monotonic() < limite and not os.waitid(os.P_PID, self._processo.pid, os.WEXITED | os.WNOHANG | os.WNOWAIT):
                time.sleep(0.02)
            # Os processos que ele abriu podem durar um pouco mais que ele. Ele tem uma sessão só sua, então o grupo não tem
            # mais ninguém, e o número do grupo ainda é dele, porque o wait só vem depois.
            os.killpg(self._processo.pid, signal.SIGKILL)
            self._processo.wait()
        self._processo = None
        if self._perfil:
            for _ in range(20):  # os últimos processos dele ainda podem gravar ali por um instante
                shutil.rmtree(self._perfil, ignore_errors=True)
                if not os.path.exists(self._perfil):
                    break
                time.sleep(0.1)
            self._perfil = None


class Servidor(ThreadingHTTPServer):
    daemon_threads = True

    def handle_error(self, *_):
        """Uma aba que fecha no meio de uma resposta não é um problema."""


class Pedido(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def do_GET(self):
        if not self._daqui():
            return
        endereco = urlsplit(self.path)
        if endereco.path == "/api/pedido":
            opcoes = parse_qs(endereco.query)
            papel = "escondido" if opcoes.get("papel") == ["escondido"] else "previa"
            depois = opcoes.get("depois", ["0"])[0]
            pedido = self.server.navegador.esperar_pedido(int(depois) if depois.isdecimal() else 0, papel)
            return self._responder(200, json.dumps(pedido, ensure_ascii=False).encode(), "application/json")
        arquivo = PASTA / (endereco.path.removeprefix("/") or "index.html")
        if arquivo.parent != PASTA or not arquivo.is_file():
            return self._responder(404)
        tipo = "text/javascript" if arquivo.suffix == ".js" else mimetypes.guess_type(arquivo.name)[0] or "text/plain"
        self._responder(200, arquivo.read_bytes(), tipo, regras(arquivo.name))

    def do_POST(self):
        # Só a própria página responde. O quadro com o código do aluno se apresenta com a origem "null".
        if not self._daqui():
            return
        tamanho = self.headers.get("Content-Length", "")
        if self.path != "/api/resultado" or self.headers.get("Origin") != f"http://{self.headers['Host']}":
            return self._responder(403)
        if not tamanho.isdecimal() or int(tamanho) > MAIOR_RESULTADO:
            return self._responder(413)
        corpo = json.loads(self.rfile.read(int(tamanho)))
        self.server.navegador.receber(corpo["versao"], corpo["resultado"])
        self._responder(200, b"{}", "application/json")

    def _daqui(self):
        """Um site de fora pode apontar o nome dele para 127.0.0.1, mas o Host continua sendo o dele."""
        porta = self.server.server_port
        if self.headers.get("Host") in (f"{ENDERECO}:{porta}", f"localhost:{porta}"):
            return True
        self._responder(403)
        return False

    def _responder(self, codigo, corpo=b"", tipo="text/plain", regras="default-src 'none'"):
        if codigo >= 400:
            self.close_connection = True  # o corpo do pedido pode não ter sido lido
        self.send_response(codigo)
        self.send_header("Content-Type", f"{tipo}; charset=utf-8")
        self.send_header("Content-Length", str(len(corpo)))
        self.send_header("Content-Security-Policy", regras)
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.end_headers()
        self.wfile.write(corpo)

    def log_message(self, *_):
        pass


def regras(nome):
    """O que cada página pode fazer. A do aluno fica isolada: não busca nada nem enxerga o resto."""
    if nome == "pagina.html":
        return (
            "sandbox allow-scripts allow-forms; default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' data:; "
            "style-src 'unsafe-inline' data:; img-src data:; form-action 'none'"
        )
    return "default-src 'self'; style-src 'self' 'unsafe-inline'; base-uri 'none'; form-action 'none'"

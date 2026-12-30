"""Os exercícios, na ordem do curso, e o progresso do aluno."""

import re
from dataclasses import dataclass
from functools import cached_property
from itertools import groupby
from pathlib import Path


@dataclass(frozen=True)
class Exercicio:
    """O original, a solução, as dicas e a teoria ficam em conteudo/ e nunca mudam; o aluno edita a
    cópia que está em exercicios/."""

    raiz: Path
    topico: str  # 02_css
    nome: str  # ex003_lado_a_lado

    @property
    def numero(self):
        return int(self.nome[2:5])

    @property
    def pasta(self):
        return self.raiz / "exercicios" / self.topico / self.nome

    @property
    def arquivo_da_solucao(self):
        return self._conteudo("solucoes")

    def _conteudo(self, tipo, final=".txt"):
        return self.raiz / "conteudo" / tipo / self.topico / (self.nome + final)

    @cached_property
    def _original(self):
        return separar(self._conteudo("originais").read_text(encoding="utf-8"))

    @property
    def original(self):
        return self._original[1]

    @cached_property
    def solucao(self):
        return separar(self.arquivo_da_solucao.read_text(encoding="utf-8"))[1]

    @property
    def titulo(self):
        return self._original[0].partition("\n")[0].strip()

    @property
    def enunciado(self):
        return self._original[0].partition("\n")[2].strip()

    @property
    def principal(self):
        """O arquivo que tem o defeito."""
        return self.pasta / next(nome for nome, texto in self.original.items() if texto != self.solucao[nome])

    @cached_property
    def conferencia(self):
        """O JavaScript que usa a página pronta e diz o que está errado nela."""
        return self._conteudo("conferencias", ".js").read_text(encoding="utf-8")

    def ler(self):
        """O que o aluno escreveu. Um erro de OSError é um arquivo que sumiu."""
        return {nome: (self.pasta / nome).read_text(encoding="utf-8", errors="replace") for nome in self.original}

    @cached_property
    def dicas(self):
        """Da mais leve para a mais direta. No arquivo, são separadas por uma linha com "~"."""
        return self._conteudo("dicas").read_text(encoding="utf-8").strip().split("\n~\n")

    @cached_property
    def teoria(self):
        """O que está por trás do exercício. A primeira linha é o título. Vazio se não houver."""
        arquivo = self._conteudo("teoria")
        return arquivo.read_text(encoding="utf-8").strip() if arquivo.exists() else ""

    def voltar_ao_original(self):
        self.pasta.mkdir(parents=True, exist_ok=True)
        for nome, texto in self.original.items():
            (self.pasta / nome).write_text(texto, encoding="utf-8")

    def repor_o_que_falta(self):
        """Traz de volta só os arquivos que não existem, sem tocar nos que o aluno já editou."""
        self.pasta.mkdir(parents=True, exist_ok=True)
        for nome, texto in self.original.items():
            if not (self.pasta / nome).exists():
                (self.pasta / nome).write_text(texto, encoding="utf-8")


def separar(texto):
    """O que vem antes dos arquivos e os arquivos, cada um depois de uma linha "=== nome ==="."""
    comeco, *partes = re.split(r"^=== (.+) ===\n", texto, flags=re.M)
    return comeco, dict(zip(partes[::2], partes[1::2]))


class Curso:
    def __init__(self, raiz):
        originais = sorted((raiz / "conteudo" / "originais").glob("*/ex*.txt"))
        self.exercicios = [Exercicio(raiz, a.parent.name, a.stem) for a in originais]
        self._progresso = raiz / ".progresso"
        self._feitos = set()
        if self._progresso.exists():
            self._feitos.update(self._progresso.read_text(encoding="utf-8").split())

    @property
    def total_feitos(self):
        return sum(map(self.feito, self.exercicios))

    @property
    def por_topico(self):
        return [(topico, list(grupo)) for topico, grupo in groupby(self.exercicios, lambda e: e.topico)]

    def feito(self, exercicio):
        return exercicio.nome in self._feitos

    def por_numero(self, numero):
        return next((e for e in self.exercicios if e.numero == numero), None)

    def primeiro_pendente(self):
        return next((e for e in self.exercicios if not self.feito(e)), None)

    def proximo_pendente(self, atual):
        """O próximo depois do atual; se não houver, volta aos que foram pulados."""
        depois = (e for e in self.exercicios if e.numero > atual.numero and not self.feito(e))
        return next(depois, None) or self.primeiro_pendente()

    def preparar_exercicios(self):
        """Cria em exercicios/ as cópias que ainda não existem, sem tocar nas que o aluno já editou."""
        for exercicio in self.exercicios:
            exercicio.repor_o_que_falta()

    def marcar_feito(self, exercicio):
        if not self.feito(exercicio):
            self._feitos.add(exercicio.nome)
            self._salvar()

    def recomecar(self, exercicio):
        exercicio.voltar_ao_original()
        self._feitos.discard(exercicio.nome)
        self._salvar()

    def recomecar_tudo(self):
        for exercicio in self.exercicios:
            exercicio.voltar_ao_original()
        self._feitos.clear()
        self._salvar()

    def _salvar(self):
        self._progresso.write_text("".join(f"{n}\n" for n in sorted(self._feitos)), encoding="utf-8")

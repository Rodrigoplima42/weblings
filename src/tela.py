"""Tudo o que é impresso na tela."""

import shutil
import textwrap
from pathlib import Path

from terminal import amarelo, apagado, ciano, negrito, verde, vermelho

LARGURA_BARRA = 30
MAIOR_LINHA = 90
MAX_ERROS = 3
MAX_LINHAS_DO_CONSOLE = 20


def cabecalho(curso, exercicio):
    feitos, total = curso.total_feitos, len(curso.exercicios)
    cheio = feitos * LARGURA_BARRA // total
    barra = verde("█" * cheio) + apagado("░" * (LARGURA_BARRA - cheio))
    print(f"{negrito('WEBLINGS')}  {barra}  {feitos}/{total}\n")
    print(negrito(f"Exercício {exercicio.numero}: {exercicio.titulo}"))
    print(ciano(caminho(exercicio.principal)) + "\n")


def enunciado(exercicio):
    _texto(exercicio.enunciado)
    print()


def previa(endereco):
    print(apagado("Prévia: ") + ciano(endereco) + "\n")


def resultado(exercicio, r):
    if r is None:
        print(amarelo(negrito("Falta um navegador para conferir a página")))
        _texto("Não encontrei o Chrome, o Chromium nem o Firefox. Abra a prévia em qualquer navegador e deixe a aba à vista: ela confere, e o resultado aparece aqui.")
        return
    if r["saida"].strip():
        linhas = r["saida"].split("\n")
        print(apagado("No console:"))
        for linha in linhas[:MAX_LINHAS_DO_CONSOLE]:
            print("  " + limpo(linha))
        if len(linhas) > MAX_LINHAS_DO_CONSOLE:
            print(apagado(f"  … e mais {len(linhas) - MAX_LINHAS_DO_CONSOLE} linhas"))
        print()

    print(verde(negrito("✓ Passou!")) if r["passou"] else vermelho(negrito(f"✗ {r['titulo']}")))
    for erro in r["erros"][:MAX_ERROS]:
        print()
        _erro(exercicio, erro)
    if r["conferencias"]:
        print()
    for conferencia in r["conferencias"]:
        falha = conferencia.get("falha")
        print("  " + (vermelho("✗") if falha else verde("✓")) + " " + conferencia["nome"])
        if falha:
            _texto(limpo(falha), recuo="      ")
    if r["avisos"]:
        print("\n" + amarelo("O navegador não reclama destes, mas eu estranhei:"))
        for aviso in r["avisos"]:
            print("  " + ciano(f"{caminho(exercicio.pasta / aviso['arquivo'])}:{aviso['linha']}"))
            _texto(limpo(aviso["texto"]), recuo="      ")


def _erro(exercicio, erro):
    if not erro.get("linha"):
        _texto(limpo(erro["texto"]))
        return
    print(ciano(f"{caminho(exercicio.pasta / erro['arquivo'])}:{erro['linha']}"))
    print(limpo(erro["texto"]))
    margem = f"{erro['linha']:5} | "
    print(apagado(margem) + limpo(erro["trecho"]))
    if erro.get("coluna"):
        print(" " * (len(margem) + erro["coluna"] - 1) + vermelho("^"))


def limpo(texto):
    """O que vem da página pode ter qualquer coisa, e um código do terminal mexeria na tela."""
    return "".join(letra if letra.isprintable() or letra == "\n" else " " for letra in texto)


def dicas(exercicio, r, quantas):
    """O botão de dica: explica o erro atual e mostra as primeiras dicas do exercício."""
    print()
    if r and r["explicacao"]:
        print(amarelo(negrito("O que esse erro quer dizer")))
        _texto(r["explicacao"], recuo="  ")
        print()
    total = len(exercicio.dicas)
    for numero, dica in enumerate(exercicio.dicas[: max(quantas, 0)], start=1):
        print(amarelo(negrito(f"Dica {numero} de {total}")))
        _texto(dica, recuo="  ")
        print()


def teoria(exercicio):
    """O botão de teoria: o que está por trás do exercício, sem entregar a resposta."""
    titulo, _, texto = exercicio.teoria.partition("\n")
    print(amarelo(negrito(f"Teoria: {titulo}")) + "\n")
    _texto(texto.strip("\n"), recuo="  ")


def _texto(texto, recuo=""):
    """Quebra as linhas compridas na largura da tela. As recuadas são exemplos de código e ficam como estão."""
    largura = min(MAIOR_LINHA, shutil.get_terminal_size().columns)
    for linha in texto.split("\n"):
        if linha.startswith("  "):
            print(recuo + "  " + ciano(linha))
        else:
            seguinte = recuo + ("  " if linha.startswith("- ") else "")
            print(textwrap.fill(linha, largura, initial_indent=recuo, subsequent_indent=seguinte, break_on_hyphens=False) if linha else "")


def solucao(exercicio):
    print("\n" + apagado(f"Compare com uma solução possível: {caminho(exercicio.arquivo_da_solucao)}"))


def mapa(curso, atual):
    """Uma linha por tópico, para caber na tela."""
    print(negrito(f"Progresso: {curso.total_feitos}/{len(curso.exercicios)}") + "\n")
    for topico, grupo in curso.por_topico:
        marcas = "".join(amarelo("▶") if e == atual else _marca(curso, e) for e in grupo)
        print(f"  {topico:<25} {grupo[0].numero:3} a {grupo[-1].numero:<3}  {marcas}")
    print()


def lista(curso):
    for topico, grupo in curso.por_topico:
        print(negrito(topico))
        for e in grupo:
            print(f"  {_marca(curso, e)} {e.numero:3}  {e.titulo}")
    print(f"\nFeitos: {curso.total_feitos}/{len(curso.exercicios)}")


def _marca(curso, exercicio):
    return verde("✓") if curso.feito(exercicio) else apagado("·")


def fim():
    print(verde(negrito("Você terminou todos os exercícios. Parabéns!")))


def caminho(arquivo):
    """Relativo à pasta atual, se estiver dentro dela."""
    atual = Path.cwd()
    return str(arquivo.relative_to(atual) if arquivo.is_relative_to(atual) else arquivo)

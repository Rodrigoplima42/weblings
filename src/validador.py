"""Confere o conteúdo do curso: todo original falha, toda solução passa, e nada está faltando."""

import re
import sys

from navegador import Navegador
from terminal import verde, vermelho

LACO = "while (true) {}\n"


def validar(exercicios):
    achados = []
    with Navegador(porta=0) as navegador:
        for exercicio in exercicios:
            achados += [f"{exercicio.nome}: {problema}" for problema in problemas(exercicio, navegador)]
        # O laço precisa ser parado, e o exercício seguinte, funcionar.
        com_script = next((e for e in exercicios if "script.js" in e.original), None)
        if com_script:
            preso = navegador.avaliar(com_script, {**com_script.original, "script.js": LACO})
            if preso["passou"] or not preso["explicacao"]:
                achados.append(f"laço sem fim: {preso['titulo']}")
            if not navegador.avaliar(com_script, com_script.solucao)["passou"]:
                achados.append("depois do laço sem fim, a solução não passa")
    for achado in achados:
        print(vermelho("✗ ") + achado)
    print(vermelho(f"{len(achados)} problema(s).") if achados else verde(f"✓ {len(exercicios)} exercício(s), sem problemas."))
    return not achados


def problemas(exercicio, navegador):
    antes = navegador.avaliar(exercicio, exercicio.original)
    if antes is None:
        sys.exit("Para validar, preciso do Chrome, do Chromium ou do Firefox.")
    depois = navegador.avaliar(exercicio, exercicio.solucao)
    if antes["passou"]:
        yield "o original já passa"
    if not antes["conferencias"]:
        yield f"o original não chega a ser conferido ({antes['titulo']})"
    for conferencia in antes["conferencias"]:
        if (conferencia.get("falha") or "").startswith("Não consegui"):
            yield f"o original quebra a conferência: {conferencia['falha']}"
    if not depois["passou"]:
        falhas = [c["falha"] for c in depois["conferencias"] if c.get("falha")] + [e["texto"] for e in depois["erros"]]
        yield f"a solução não passa ({depois['titulo']}): {' | '.join(falhas)}"
    if exercicio.original.keys() != exercicio.solucao.keys():
        yield "a solução não tem os mesmos arquivos do original"
    if not exercicio.titulo or not exercicio.enunciado:
        yield "falta o título ou o enunciado"
    if not 2 <= len(exercicio.dicas) <= 5:
        yield f"tem {len(exercicio.dicas)} dica(s), e devia ter de 2 a 5"
    if not re.search(r"\n", exercicio.teoria):
        yield "falta a teoria"

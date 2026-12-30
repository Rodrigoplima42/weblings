async function escolher(cidade) {
  await clicar(um(`[data-cidade="${cidade}"]`));
  await esperar(120);
  return texto(um("#clima"));
}

for (const [cidade, certo] of [["recife", "Recife: 29 graus"], ["lima", "Não achei o clima de Lima"], ["curitiba", "Curitiba: 14 graus"]]) {
  confere(certo, async () => {
    const achado = await escolher(cidade);
    if (achado !== certo) return achado ? `Apareceu "${achado}".` : "Não apareceu nada.";
  });
}

reabrir({ rede: { "recife.json": { status: 500 } } });

confere("Com um erro 500, também avisa", async () => {
  const achado = await escolher("recife");
  if (achado !== "Não achei o clima de Recife") return achado ? `Apareceu "${achado}".` : "Não apareceu nada.";
});

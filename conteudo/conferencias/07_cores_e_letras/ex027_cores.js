const minimo = 4.5;

for (const [seletor, nome] of [[".texto", "O parágrafo"], ["button", "O botão"]]) {
  confere(`${nome} tem contraste de pelo menos 4,5`, () => {
    const achado = contraste(um(seletor));
    if (achado < minimo) return `O contraste é ${(Math.floor(achado * 10) / 10).toFixed(1).replace(".", ",")}.`;
  });
}

confere("O fundo da faixa é preto e meio transparente", () => {
  const fundo = estilo(um(".faixa")).backgroundColor;
  if (fundo !== cor("rgb(0 0 0 / 0.5)")) return `O fundo é ${fundo}.`;
});

confere("O texto da faixa não é transparente", () => {
  if (estilo(um(".faixa")).opacity !== "1") return `O opacity da faixa é ${estilo(um(".faixa")).opacity}, e vale para o texto também.`;
  if (estilo(um(".faixa")).color !== cor("white")) return `A cor dele é ${estilo(um(".faixa")).color}.`;
});

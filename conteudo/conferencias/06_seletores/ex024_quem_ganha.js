const [ver, comprar] = todos("button");

confere('"Comprar" é verde, com a letra branca', () => {
  if (estilo(comprar).backgroundColor !== cor("#1f8f63")) return `O fundo dele é ${estilo(comprar).backgroundColor}.`;
  if (estilo(comprar).color !== cor("white")) return `A letra dele é ${estilo(comprar).color}.`;
});

confere('"Ver mais" continua cinza', () => {
  if (estilo(ver).backgroundColor !== cor("#dfe4ea")) return `O fundo dele é ${estilo(ver).backgroundColor}.`;
});

confere("Os dois continuam com o mesmo espaço e sem borda", () => {
  for (const botao of [ver, comprar]) {
    const { paddingLeft, borderTopWidth } = estilo(botao);
    if (paddingLeft !== "16px" || borderTopWidth !== "0px") return `"${texto(botao)}" perdeu o resto da regra.`;
  }
});

confere("Sem !important, e sem estilo no HTML", () => {
  if (todos("[style]").length) return "Há um style escrito no HTML.";
  for (const regra of document.styleSheets[0].cssRules) {
    for (const nome of regra.style ?? []) if (regra.style.getPropertyPriority(nome)) return `A regra ${regra.selectorText} usa !important.`;
  }
});

const itens = () => todos(".bichos > *").map(lugar);

for (const [tela, esperadas] of [[900, 4], [600, 3], [380, 2], [300, 1]]) {
  confere(`Em uma tela de ${tela}px, há ${esperadas} coluna${esperadas > 1 ? "s" : ""}`, async () => {
    await largura(tela);
    const lista = itens();
    const primeira = lista.filter(({ top }) => Math.abs(top - lista[0].top) < 2);
    if (primeira.length !== esperadas) return `Achei ${primeira.length}.`;
    const sobra = Math.round(lugar(um(".bichos")).right - primeira.at(-1).right);
    if (sobra > 1) return `As colunas não preenchem a linha: sobram ${sobra}px.`;
    if (sobra < -1) return `A última passa ${-sobra}px da tela.`;
  });
}

confere("Sem usar o @media", () => {
  if ([...document.styleSheets[0].cssRules].some((regra) => regra instanceof CSSMediaRule)) return "Há um @media no estilo.css.";
});

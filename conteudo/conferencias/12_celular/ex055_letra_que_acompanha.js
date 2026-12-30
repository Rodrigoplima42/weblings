for (const [tela, certo] of [[320, 28], [600, 36], [800, 48], [1200, 60]]) {
  confere(`Em uma tela de ${tela}px, o título tem ${certo}px`, async () => {
    await largura(tela);
    const achado = parseFloat(estilo(um("h1")).fontSize);
    if (Math.abs(achado - certo) > 0.5) return `Ele tem ${Math.round(achado)}px.`;
  });
}

confere("Sem usar o @media", () => {
  if ([...document.styleSheets[0].cssRules].some((regra) => regra instanceof CSSMediaRule)) return "Há um @media no estilo.css.";
});

const porCima = (x, y) => document.elementFromPoint(x, y);
const meio = (seletor) => {
  const { left, top, width, height } = lugar(um(seletor));
  return [left + width / 2, top + height / 2];
};

confere("A janela fica por cima de tudo", () => {
  const { left, top, right, bottom } = lugar(um(".janela"));
  for (const [x, y] of [[left + 3, top + 3], [right - 3, top + 3], [left + 3, bottom - 3], [right - 3, bottom - 3]]) {
    const achado = porCima(x, y);
    if (!achado) return "Uma parte da janela está fora da tela.";
    if (!um(".janela").contains(achado)) return `Um pedaço dela está coberto por: ${achado.className || achado.localName}.`;
  }
});

confere("O fundo escuro cobre o menu", () => {
  const { left, top } = lugar(um(".menu"));
  const achado = porCima(left + 5, top + 5);
  if (achado !== um(".fundo")) return `Em cima do menu está: ${achado?.className || achado?.localName}.`;
});

confere("O fundo escuro cobre a tela inteira", () => {
  const { width, height } = lugar(um(".fundo"));
  if (width < innerWidth - 20 || height < innerHeight - 20) return `Ele tem ${Math.round(width)}px por ${Math.round(height)}px.`;
  if (porCima(5, innerHeight - 5) !== um(".fundo")) return "No canto de baixo, ele não aparece.";
});

confere("O botão da janela pode ser clicado", () => {
  if (porCima(...meio(".janela button")) !== um(".janela button")) return "Algo está em cima dele.";
});

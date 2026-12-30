const foto = () => um(".foto");

confere("A foto tem 120px por 120px", () => {
  const { width, height } = lugar(foto());
  if (Math.round(width) !== 120 || Math.round(height) !== 120) return `Ela tem ${Math.round(width)}px por ${Math.round(height)}px.`;
});

confere("A foto é redonda", () => {
  const canto = estilo(foto()).borderTopLeftRadius;
  const tamanho = canto.endsWith("%") ? (parseFloat(canto) / 100) * 120 : parseFloat(canto);
  if (!(tamanho >= 60)) return `O canto dela é de ${canto}.`;
});

confere("Ela tem uma borda laranja de 4px", () => {
  const { borderTopWidth, borderTopStyle, borderTopColor } = estilo(foto());
  if (borderTopStyle === "none" || borderTopWidth === "0px") return "A borda não aparece.";
  if (borderTopWidth !== "4px") return `Ela tem ${borderTopWidth}.`;
  if (borderTopColor !== cor("#f0913a")) return `Ela é ${borderTopColor}.`;
});

confere("O cartão tem uma sombra e os cantos de 16px", () => {
  if (estilo(um(".cartao")).boxShadow === "none") return "Ele está sem sombra.";
  if (estilo(um(".cartao")).borderTopLeftRadius !== "16px") return `O canto dele é de ${estilo(um(".cartao")).borderTopLeftRadius}.`;
});

confere("O nome tem uma linha tracejada, só embaixo", () => {
  const h2 = estilo(um("h2"));
  if (h2.borderBottomStyle !== "dashed" || h2.borderBottomWidth !== "2px") return `Embaixo, há uma linha ${h2.borderBottomStyle}, de ${h2.borderBottomWidth}.`;
  if ([h2.borderTopWidth, h2.borderLeftWidth, h2.borderRightWidth].some((tamanho) => tamanho !== "0px")) return "Há linhas em outros lados também.";
});

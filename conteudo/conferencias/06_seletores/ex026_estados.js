const link = () => todos("nav a")[1];
const cores = () => [estilo(link()).backgroundColor, estilo(link()).color];

confere("Sem o mouse, o link não tem fundo", () => {
  if (cores()[0] === cor("#223f78")) return "Ele já começa azul.";
});

confere("Com o mouse em cima, fundo azul e letra branca", async () => {
  const [fundo, letra] = await comEstado(link(), "hover", cores);
  if (fundo !== cor("#223f78")) return `O fundo fica ${fundo}.`;
  if (letra !== cor("white")) return `A letra fica ${letra}.`;
});

confere("Só o link sob o mouse muda", async () => {
  const outro = await comEstado(link(), "hover", () => estilo(todos("nav a")[0]).backgroundColor);
  if (outro === cor("#223f78")) return "Os outros links mudaram junto.";
});

confere("Com o foco do teclado, há um contorno de 3px", async () => {
  const { outlineStyle, outlineWidth } = await comEstado(link(), "focus", () => {
    const { outlineStyle, outlineWidth } = estilo(link());
    return { outlineStyle, outlineWidth };
  });
  if (outlineStyle === "none") return "O contorno não aparece.";
  if (outlineWidth !== "3px") return `Ele tem ${outlineWidth}.`;
});

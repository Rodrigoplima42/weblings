confere("O fundo da página é creme", () => {
  const fundo = estilo(document.body).backgroundColor;
  if (fundo !== cor("#fff4dd")) return "O estilo.css ainda não chegou à página.";
});

confere("O título é azul", () => {
  const letra = estilo(um("h1")).color;
  if (letra !== cor("#223f78")) return `A cor dele é ${letra}.`;
});

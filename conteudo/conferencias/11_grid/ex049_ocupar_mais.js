const grade = () => lugar(um(".grade"));
const coluna = () => (grade().width - 20) / 3;
const perto = (a, b) => Math.abs(a - b) < 1.5;

confere("O destaque ocupa duas colunas e duas linhas", () => {
  const { width, height } = lugar(um(".destaque"));
  if (!perto(width, coluna() * 2 + 10)) return `Ele tem ${Math.round(width)}px de largura, e duas colunas têm ${Math.round(coluna() * 2 + 10)}px.`;
  if (!perto(height, 190)) return `Ele tem ${Math.round(height)}px de altura, e duas linhas têm 190px.`;
});

confere("O destaque começa no canto de cima, à esquerda", () => {
  const { left, top } = lugar(um(".destaque"));
  if (!perto(left, grade().left) || !perto(top, grade().top)) return "Ele está em outro lugar.";
});

confere("As fotos 2 e 3 ficam ao lado dele, na terceira coluna", () => {
  const [, dois, tres] = todos(".grade > div").map(lugar);
  if (!perto(dois.right, grade().right) || !perto(tres.right, grade().right)) return "Elas não estão na última coluna.";
  if (tres.top < dois.bottom) return "A foto 3 devia estar embaixo da 2.";
});

confere("A faixa ocupa as três colunas", () => {
  const { width, top } = lugar(um(".faixa"));
  if (!perto(width, grade().width)) return `Ela tem ${Math.round(width)}px, e a grade, ${Math.round(grade().width)}px.`;
  if (top < lugar(todos(".grade > div")[5]).bottom) return "Ela devia estar embaixo das fotos.";
});

confere("A grade continua com três colunas", () => {
  const quantas = estilo(um(".grade")).gridTemplateColumns.split(" ").length;
  if (quantas !== 3) return `Ela tem ${quantas}.`;
});

const caixa = () => lugar(um("main"));

confere("Na tela de 900px, a caixa tem 600px", async () => {
  await largura(900);
  if (Math.round(caixa().width) !== 600) return `Ela tem ${Math.round(caixa().width)}px.`;
});

confere("Ela fica no meio", () => {
  const [antes, depois] = [caixa().left, document.documentElement.clientWidth - caixa().right].map(Math.round);
  if (Math.abs(antes - depois) > 1) return `Há ${antes}px à esquerda e ${depois}px à direita.`;
});

confere("Em uma tela de 400px, ela cabe", async () => {
  await largura(400);
  if (Math.round(caixa().width) !== 400) return `Ela tem ${Math.round(caixa().width)}px.`;
});

confere("O texto fica a 16px de cada lado da tela estreita", () => {
  const p = lugar(um("p"));
  const [antes, depois] = [p.left, 400 - p.right].map(Math.round);
  if (antes !== 16 || depois !== 16) return `Há ${antes}px à esquerda e ${depois}px à direita.`;
});

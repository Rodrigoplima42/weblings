const celula = (nome) => todos("th, td").find((alvo) => texto(alvo) === nome);
const perto = (a, b) => Math.abs(a - b) < 3;

confere("O almoço ocupa a segunda e a terça", () => {
  const [almoco, segunda, terca] = [um("#almoco"), celula("Segunda"), celula("Terça")].map(lugar);
  if (!perto(almoco.left, segunda.left) || !perto(almoco.right, terca.right)) return `Ele tem ${Math.round(almoco.width)}px de largura, e as duas colunas juntas têm ${Math.round(terca.right - segunda.left)}px.`;
});

confere("A natação ocupa as 14h e as 15h", () => {
  const [natacao, duas, tres] = [um("#natacao"), celula("14h"), celula("15h")].map(lugar);
  if (!perto(natacao.top, duas.top) || !perto(natacao.bottom, tres.bottom)) return "Ela só ocupa a primeira das duas linhas.";
});

confere("O xadrez fica na terça, embaixo da leitura", () => {
  const [xadrez, terca] = [celula("Xadrez"), celula("Terça")].map(lugar);
  if (!perto(xadrez.left, terca.left)) return "Ele está em outra coluna.";
});

confere("Nenhuma linha passa da tabela", () => {
  const larguras = todos("tr").map((linha) => Math.round(lugar(linha.cells[linha.cells.length - 1]).right));
  if (Math.max(...larguras) - lugar(celula("Terça")).right > 2) return "Há uma célula a mais, depois da coluna de terça.";
});

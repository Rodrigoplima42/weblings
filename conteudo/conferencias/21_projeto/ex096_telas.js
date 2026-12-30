function colunas() {
  const itens = todos("#ofertas li").map(lugar);
  return itens.filter(({ top }) => Math.abs(top - itens[0].top) < 2);
}

confere("No header, o título e o link ficam nas pontas, alinhados", async () => {
  await largura(900);
  const [titulo, link] = [lugar(um("header h1")), lugar(um("header a"))];
  const direita = document.documentElement.clientWidth - link.right;
  if (titulo.left > 40) return "O título não está à esquerda.";
  if (direita < 0 || direita > 40) return `Sobram ${Math.round(direita)}px à direita do link.`;
  const [a, b] = [titulo, link].map(({ top, bottom }) => (top + bottom) / 2);
  if (Math.abs(a - b) > 2) return `O meio dos dois está a ${Math.round(Math.abs(a - b))}px de diferença.`;
});

for (const [tela, esperadas] of [[900, 3], [560, 2], [400, 1]]) {
  confere(`Em uma tela de ${tela}px, há ${esperadas} coluna${esperadas > 1 ? "s" : ""} de ofertas`, async () => {
    await largura(tela);
    const linha = colunas();
    if (linha.length !== esperadas) return `Achei ${linha.length}.`;
    if (esperadas > 1 && Math.abs(linha[1].left - linha[0].right - 16) > 1) return `Entre elas há ${Math.round(linha[1].left - linha[0].right)}px.`;
    const sobra = lugar(um("main h2")).right - linha.at(-1).right;
    if (Math.abs(sobra) > 1) return `Elas não preenchem a linha: a diferença é de ${Math.round(sobra)}px.`;
  });
}

confere("Em uma tela de 320px, nada passa da tela", async () => {
  await largura(320);
  const passa = document.documentElement.scrollWidth - document.documentElement.clientWidth;
  await largura(900);
  if (passa > 0) return `A página ficou ${passa}px mais larga que a tela.`;
});

const brilho = (escrita) => (escrita.match(/[\d.]+/g) ?? []).slice(0, 3).reduce((soma, parte) => soma + Number(parte), 0) / 3;

confere("No modo escuro, o fundo é escuro, e dá para ler tudo", async () => {
  const claro = brilho(estilo(document.body).backgroundColor);
  await escuro(true);
  const fundo = estilo(document.body).backgroundColor;
  const cartao = estilo(um("#ofertas li")).backgroundColor;
  const ruim = ["main h2", "#ofertas p", "header h1", "header a"].find((seletor) => contraste(um(seletor)) < 4.5);
  const campos = estilo(um("#nova input")).colorScheme;
  await escuro(false);
  if (claro < 128) return "No modo claro, o fundo também está escuro.";
  if (fundo === "rgba(0, 0, 0, 0)" || brilho(fundo) > 80) return `O fundo da página é ${fundo}.`;
  if (brilho(cartao) > 110) return `O fundo dos cartões é ${cartao}.`;
  if (ruim) return `O contraste de "${ruim}" é menor que 4,5.`;
  if (!campos.includes("dark")) return "Os campos do formulário continuam claros: falta o color-scheme.";
});

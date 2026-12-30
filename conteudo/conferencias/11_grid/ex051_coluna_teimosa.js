const colunas = () => [um(".codigo"), um(".texto")].map(lugar);

for (const tela of [900, 400]) {
  confere(`Em uma tela de ${tela}px, as duas têm a mesma largura`, async () => {
    await largura(tela);
    const [a, b] = colunas().map(({ width }) => Math.round(width));
    if (Math.abs(a - b) > 1) return `Elas têm ${a}px e ${b}px.`;
  });

  confere(`Em uma tela de ${tela}px, nada passa da página`, () => {
    const passa = Math.round(document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (passa > 0) return `A página ficou ${passa}px mais larga que a tela.`;
  });
}

confere("O código comprido rola dentro da coluna dele", () => {
  let alvo = um("pre");
  while (alvo && !alvo.matches(".aula") && !["auto", "scroll"].includes(estilo(alvo).overflowX)) alvo = alvo.parentElement;
  if (!alvo || alvo.matches(".aula")) return "O que não cabe sai por cima da outra coluna, ou não dá para ler.";
  if (alvo.scrollWidth <= alvo.clientWidth) return "Não há o que rolar: o código devia continuar em uma linha.";
});

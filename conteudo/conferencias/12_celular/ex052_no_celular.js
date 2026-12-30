/** Quantas fotos há na primeira linha. */
function colunas() {
  const fotos = todos(".foto").map(lugar);
  return fotos.filter(({ top }) => Math.abs(top - fotos[0].top) < 2).length;
}

for (const [tela, esperadas] of [[900, 3], [601, 3], [600, 1], [360, 1]]) {
  confere(`Em uma tela de ${tela}px, ${esperadas === 1 ? "há uma coluna" : `há ${esperadas} colunas`}`, async () => {
    await largura(tela);
    const achadas = colunas();
    if (achadas !== esperadas) return `Achei ${achadas}.`;
  });
}

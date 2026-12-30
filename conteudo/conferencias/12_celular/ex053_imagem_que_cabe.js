const grande = () => lugar(um(".grande"));
const pequenas = () => todos(".miniaturas img");

for (const [tela, certa] of [[900, 800], [400, 400]]) {
  confere(`Em uma tela de ${tela}px, a foto grande tem ${certa}px`, async () => {
    await largura(tela);
    const { width, height } = grande();
    if (Math.abs(width - certa) > 1) return `Ela tem ${Math.round(width)}px.`;
    if (Math.abs(height - certa / 2) > 1) return `A altura devia ser ${certa / 2}px, e é ${Math.round(height)}px: ela ficou deformada.`;
  });

  confere(`Em uma tela de ${tela}px, as miniaturas são quadradas`, () => {
    for (const miniatura of pequenas()) {
      const { width, height } = lugar(miniatura);
      if (Math.abs(width - height) > 1) return `Elas têm ${Math.round(width)}px por ${Math.round(height)}px.`;
    }
    if (lugar(pequenas()[2]).right < tela - 2) return "Elas não preenchem a linha.";
  });
}

confere("As miniaturas são cortadas, e não espremidas", () => {
  if (pequenas().some((miniatura) => estilo(miniatura).objectFit !== "cover")) return `O object-fit delas é ${estilo(pequenas()[0]).objectFit}.`;
});

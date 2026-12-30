const estado = () => texto(um("#estado"));

confere('A página começa com "Silêncio"', () => {
  if (estado() !== "Silêncio") return `Ela começa com "${estado()}".`;
});

for (const [vez, id, nome, certo] of [["", "#tocar", "Tocar", "Tocando!"], ["", "#parar", "Parar", "Silêncio"], [" de novo", "#tocar", "Tocar", "Tocando!"]]) {
  confere(`Um clique em "${nome}"${vez} mostra "${certo}"`, async () => {
    await clicar(um(id));
    if (estado() !== certo) return `Apareceu "${estado()}".`;
  });
}

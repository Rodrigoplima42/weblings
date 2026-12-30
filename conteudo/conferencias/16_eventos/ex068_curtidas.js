const total = () => texto(um("#total"));

confere("A página começa com 0", () => {
  if (total() !== "0") return `Ela começa com "${total()}".`;
});

for (const [vez, quantos, esperado] of [["Um clique", 1, "1"], ["Mais um", 1, "2"], ["Dez a mais", 10, "12"]]) {
  confere(`${vez}: ${esperado}`, async () => {
    for (let i = 0; i < quantos; i++) await clicar(um("#curtir"));
    if (total() !== esperado) return `Apareceu "${total()}".`;
  });
}

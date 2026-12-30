const mostrado = () => `${texto(um("#titulo"))}: ${texto(um("#horarios"))}`;
const escolher = (linha) => clicar(um(`[data-linha="${linha}"]`));

reabrir({ rede: { "trem.json": { demora: 150 }, "barca.json": { demora: 20 } } });

confere("Uma escolha só mostra os horários dela", async () => {
  await escolher("trem");
  await esperar(250);
  if (mostrado() !== "Trem: 6h10, 7h40, 9h00") return `Apareceu "${mostrado()}".`;
});

confere("Trem e, logo depois, barca: fica a barca", async () => {
  await escolher("trem");
  await escolher("barca");
  await esperar(300);
  if (mostrado() !== "Barca: 8h00, 12h00") return `Depois de tudo chegar, apareceu "${mostrado()}".`;
});

confere("Trem, barca e trem de novo: fica o trem", async () => {
  await escolher("trem");
  await escolher("barca");
  await escolher("trem");
  await esperar(300);
  if (mostrado() !== "Trem: 6h10, 7h40, 9h00") return `Apareceu "${mostrado()}".`;
});

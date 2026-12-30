const bolinha = (nome) => todos("label").find((label) => texto(label) === nome)?.querySelector("input");
const enviado = () => Object.fromEntries(new FormData(um("form")));

confere("A média já vem marcada", () => {
  if (!bolinha("Média")?.checked) return "Ela começa desmarcada.";
  if (enviado().tamanho !== "m") return `O pedido leva: ${JSON.stringify(enviado())}`;
});

for (const [nome, valor] of [["Pequena", "p"], ["Grande", "g"]]) {
  confere(`Ao marcar ${nome}, só ela fica marcada`, async () => {
    await clicar(bolinha(nome));
    const marcadas = ["Pequena", "Média", "Grande"].filter((outra) => bolinha(outra).checked);
    if (marcadas.length !== 1) return `Ficaram marcadas: ${marcadas.join(", ")}.`;
    if (enviado().tamanho !== valor) return `O pedido leva: ${JSON.stringify(enviado())}`;
  });
}

confere("A borda liga e desliga, sem mexer no tamanho", async () => {
  await clicar(bolinha("Borda recheada"));
  if (!("borda" in enviado())) return 'Marquei, e o pedido não leva "borda".';
  if (enviado().tamanho !== "g") return "Marcar a borda mudou o tamanho.";
  await clicar(bolinha("Borda recheada"));
  if ("borda" in enviado()) return "Cliquei de novo, e ela continuou marcada.";
});

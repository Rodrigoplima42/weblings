const assuntos = () => todos("#cartas li").map((li) => texto(li).replace(/ ?✕$/, ""));
const apagar = (assunto) => clicar(todos("#cartas li").find((li) => texto(li).startsWith(assunto)).querySelector("button"));

confere("Começa com 4 cartas", () => {
  if (assuntos().length !== 4 || texto(um("#titulo")) !== "4 cartas") return `Há ${assuntos().length} na lista, e o título diz "${texto(um("#titulo"))}".`;
});

for (const [assunto, sobram] of [["Convite", ["Conta de luz", "Cartão-postal", "Propaganda"]], ["Cartão-postal", ["Conta de luz", "Propaganda"]], ["Propaganda", ["Conta de luz"]]]) {
  confere(`Apagar "${assunto}" deixa ${sobram.join(", ")}`, async () => {
    if (!assuntos().includes(assunto)) return "Essa carta já tinha sumido antes.";
    await apagar(assunto);
    if (assuntos().join() !== sobram.join()) return `Sobrou: ${assuntos().join(", ") || "nada"}.`;
    if (texto(um("#titulo")) !== `${sobram.length} cartas`) return `O título diz "${texto(um("#titulo"))}".`;
  });
}

const nomes = () => todos("#recados li").map((li) => texto(li).replace(/ ?Apagar$/, ""));

confere("Três cliques criam três recados, o mais novo em cima", async () => {
  for (let i = 0; i < 3; i++) await clicar(um("#novo"));
  if (nomes().length !== 3) return `Há ${nomes().length} na lista: ${nomes().join(", ") || "nada"}.`;
  if (nomes().join() !== "Recado 3,Recado 2,Recado 1") return `A ordem é: ${nomes().join(", ")}.`;
});

confere('Cada recado tem um botão "Apagar"', () => {
  const sem = todos("#recados li").filter((li) => li.querySelectorAll("button").length !== 1).length;
  if (sem) return `${sem} deles não têm exatamente um.`;
});

confere('"Apagar" tira só o recado dele', async () => {
  const doMeio = todos("#recados li").find((li) => texto(li).startsWith("Recado 2"));
  if (!doMeio) return "Não achei o Recado 2 para apagar.";
  await clicar(doMeio.querySelector("button"));
  if (!um("#recados")) return "A lista inteira sumiu.";
  if (nomes().join() !== "Recado 3,Recado 1") return `Sobrou: ${nomes().join(", ") || "nada"}.`;
});

async function somar(a, b) {
  digitar(um("#almoco"), a);
  digitar(um("#suco"), b);
  await clicar(um("#somar"));
  return um("#total").textContent.replace(/\s+/g, " ").trim();
}

for (const [a, b, certo] of [["10", "5", "15,00"], ["22.5", "7.25", "29,75"], ["18", "", "18,00"]]) {
  confere(`${a.replace(".", ",")} e ${b.replace(".", ",") || "vazio"}: Total: ${certo}`, async () => {
    const achado = await somar(a, b);
    if (achado !== `Total: ${certo}`) return `Apareceu "${achado}".`;
  });
}

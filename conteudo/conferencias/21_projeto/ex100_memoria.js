const nomes = () => todos("#ofertas > li h3").map(texto).join(", ");
const avisoAparece = () => lugar(um("#vazio")).height > 0;
const pediu = () => pedidos().some(({ nome }) => nome === "ofertas.json");
const tres = "Vaso de barro, Furadeira, Torto Arado";

async function oferecer(nome) {
  digitar(um("#nome"), nome);
  um("#tipo").value = "Livro";
  digitar(um("#dono"), "Davi");
  await enviar(um("#nova"));
}

async function retirar(nome) {
  const cartao = todos("#ofertas > li").find((li) => texto(li.querySelector("h3")) === nome);
  if (cartao) await clicar(cartao.querySelector("button"));
}

confere("Na primeira visita, as ofertas vêm do arquivo", async () => {
  await esperar(100);
  if (!pediu()) return "A página não pediu o ofertas.json.";
  if (nomes() !== tres) return `Apareceu: ${nomes() || "nada"}.`;
  if (avisoAparece()) return "O aviso está na tela, mesmo com ofertas.";
});

confere("Oferecer uma e retirar outra", async () => {
  await oferecer("Iracema");
  await retirar("Furadeira");
  if (nomes() !== "Iracema, Vaso de barro, Torto Arado") return `Ficou: ${nomes() || "nada"}.`;
});

reabrir();

confere("Na volta, o mural está como foi deixado", async () => {
  await esperar(100);
  if (nomes() !== "Iracema, Vaso de barro, Torto Arado") return `Apareceu: ${nomes() || "nada"}.`;
  if (pediu()) return "A página pediu o arquivo de novo, sem precisar.";
});

confere("Retirar todas deixa o mural vazio", async () => {
  for (const nome of ["Iracema", "Vaso de barro", "Torto Arado"]) await retirar(nome);
  if (nomes() !== "") return `Sobrou: ${nomes()}.`;
});

reabrir();

confere("Na volta, ele continua vazio", async () => {
  await esperar(100);
  if (nomes() !== "") return `Voltaram: ${nomes()}.`;
});

for (const [caso, mudancas] of [
  ["Sem internet", { guardado: {}, rede: { "ofertas.json": { fora: true } } }],
  ["Com um erro 500", { guardado: {}, rede: { "ofertas.json": { status: 500, texto: "[]" } } }],
]) {
  reabrir(mudancas);
  confere(`${caso}, a página avisa, e o formulário funciona`, async () => {
    await esperar(100);
    if (!avisoAparece() || texto(um("#vazio")) !== "Não consegui abrir o mural.") return avisoAparece() ? `O aviso diz "${texto(um("#vazio"))}"` : "Não há nenhum aviso na tela.";
    await oferecer("Quarup");
    if (nomes() !== "Quarup") return `Ofereci um livro, e apareceu: ${nomes() || "nada"}.`;
  });
}

// Estraga o que a página guardou, seja qual for o nome que ela escolheu.
reabrir(() => ({ guardado: Object.fromEntries(Object.keys(guardado()).map((nome) => [nome, '[{"nome":'])) }));

confere("Com o guardado estragado, também avisa", async () => {
  await esperar(100);
  if (!Object.keys(guardado()).length) return "Nada tinha ficado guardado depois de oferecer.";
  if (!avisoAparece() || texto(um("#vazio")) !== "Não consegui abrir o mural.") return avisoAparece() ? `O aviso diz "${texto(um("#vazio"))}"` : "Não há nenhum aviso na tela.";
});

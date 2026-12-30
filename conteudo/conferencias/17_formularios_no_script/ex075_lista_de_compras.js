const itens = () => todos("#lista li").map(texto);

async function adicionar(item) {
  digitar(um("#item"), item);
  return enviar(um("#formulario"));
}

confere("Enviar o formulário não recarrega a página", async () => {
  const envio = await adicionar("pão");
  if (envio?.trocariaDePagina) return "O navegador ia recarregar a página, e a lista voltaria a ficar vazia.";
});

confere("O item entra na lista, e o campo fica vazio", () => {
  if (itens().join() !== "pão") return `Adicionei "pão", e a lista ficou com: ${itens().join(", ") || "nada"}.`;
  if (um("#item").value !== "") return `O campo continuou com "${um("#item").value}".`;
});

confere("Um item com sinais de HTML aparece como foi escrito", async () => {
  await adicionar("<b>leite</b>");
  if (um("#lista b")) return "O <b> virou negrito: o texto foi lido como HTML.";
  if (itens().at(-1) !== "<b>leite</b>") return `Apareceu "${itens().at(-1)}".`;
});

confere("Um item vazio não entra", async () => {
  const antes = itens().length;
  await adicionar("");
  await adicionar("   ");
  if (itens().length !== antes) return `Entraram ${itens().length - antes} linhas vazias.`;
});

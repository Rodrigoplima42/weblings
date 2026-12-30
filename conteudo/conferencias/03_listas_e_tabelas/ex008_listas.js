const itens = (lista) => [...(lista?.children ?? [])].filter((filho) => filho.localName === "li");

confere("Os ingredientes têm bolinhas", () => {
  const nome = um("#ingredientes")?.localName;
  if (nome !== "ul") return `A lista de ingredientes é uma ${nome}.`;
});

confere("O preparo tem números, de 1 a 3", () => {
  const lista = um("#preparo");
  if (lista?.localName !== "ol") return `A lista do preparo é uma ${lista?.localName}.`;
  if (itens(lista).length !== 3) return `Ela devia ter 3 passos, e tem ${itens(lista).length}.`;
});

confere("Os ingredientes são três", () => {
  const quantos = itens(um("#ingredientes")).length;
  if (quantos !== 3) return `Achei ${quantos}. Os recheios não contam como ingredientes.`;
});

confere('Queijo e goiabada ficam em uma lista dentro de "Recheio"', () => {
  const recheio = itens(um("#ingredientes")).find((li) => li.textContent.trim().startsWith("Recheio"));
  const dentro = recheio?.querySelector(":scope > ul, :scope > ol");
  if (!dentro) return "O item do recheio não tem uma lista dentro dele.";
  if (dentro.localName !== "ul") return "Eles não têm uma ordem: use bolinhas.";
  if (itens(dentro).map(texto).join() !== "Queijo,Goiabada") return `Dentro dele há: ${itens(dentro).map(texto).join(", ")}.`;
});

confere("Os três livros aparecem, com quem os escreveu", async () => {
  await esperar(150);
  const achados = todos("#livros li").map(texto);
  const certos = ["Vidas Secas, de Graciliano Ramos", "A Hora da Estrela, de Clarice Lispector", "Quarto de Despejo, de Carolina Maria de Jesus"];
  if (achados.join("|") !== certos.join("|")) return achados.length ? `Apareceram ${achados.length} itens. O primeiro é "${achados[0]}".` : "A lista está vazia.";
});

confere("Os dados vieram do livros.json", () => {
  if (!pedidos().some(({ nome }) => nome === "livros.json")) return "A página não pediu esse arquivo.";
});

reabrir({ rede: { "livros.json": { texto: '[{"titulo":"Iracema","autor":"José de Alencar"}]' } } });

confere("Com outros dados, a lista muda", async () => {
  await esperar(150);
  const achados = todos("#livros li").map(texto).join("|");
  if (achados !== "Iracema, de José de Alencar") return `Troquei o arquivo por outro, com um livro só, e apareceu: ${achados || "nada"}.`;
});

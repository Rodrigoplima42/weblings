confere("Os três preços aparecem", () => {
  const achados = todos("#precos li").map(texto);
  if (achados.join() !== "Rede: R$ 120,Moringa: R$ 45,Cesto: R$ 80") return `Apareceu: ${achados.join(", ") || "nada"}.`;
});

for (const [posicao, nome, desligado] of [[0, "Rede", false], [1, "Moringa", true], [2, "Cesto", false]]) {
  confere(`O botão de ${nome} está ${desligado ? "desligado" : "ligado"}`, () => {
    if (todos("li button")[posicao].disabled !== desligado) return desligado ? "Ele ainda pode ser clicado, com o estoque em zero." : "Ele está desligado, e há estoque.";
  });
}

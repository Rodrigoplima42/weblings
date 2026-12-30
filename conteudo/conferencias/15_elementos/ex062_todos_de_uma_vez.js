confere('Todos os preços têm "R$ " na frente', () => {
  const achados = todos(".preco").map(texto);
  if (achados.join() !== "R$ 6,R$ 9,R$ 12") return `Eles estão assim: ${achados.join(", ")}.`;
});

confere('A última linha diz "3 produtos"', () => {
  if (texto(um("#quantos")) !== "3 produtos") return `Ela diz "${texto(um("#quantos"))}".`;
});

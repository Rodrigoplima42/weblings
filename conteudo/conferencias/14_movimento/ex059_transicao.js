const doar = um(".doar");
const segundos = (valor) => parseFloat(valor) * (valor.trim().endsWith("ms") ? 0.001 : 1);
const transicoes = () => {
  const { transitionProperty, transitionDuration } = estilo(doar);
  const tempos = transitionDuration.split(",").map(segundos);
  return transitionProperty.split(",").map((nome, i) => [nome.trim(), tempos[i % tempos.length]]);
};

for (const [nome, rotulo] of [["background-color", "A cor de fundo"], ["transform", "O transform"]]) {
  confere(`${rotulo} muda em 0,2 segundo, na ida e na volta`, async () => {
    const tempoDe = () => transicoes().find(([achado]) => achado === nome)?.[1] ?? 0;
    const [volta, ida] = [tempoDe(), await comEstado(doar, "hover", tempoDe)];
    if (!volta && !ida) return "Não há uma transição para ela.";
    if (!volta) return "Só há transição com o mouse em cima: na volta, muda de uma vez.";
    if (Math.abs(volta - 0.2) > 0.001 || Math.abs(ida - 0.2) > 0.001) return `O tempo é de ${volta} segundo na volta e de ${ida} na ida.`;
  });
}

confere("Nada além dos dois tem transição", () => {
  const outros = transicoes().filter(([nome, tempo]) => tempo > 0 && !["background-color", "transform"].includes(nome));
  if (outros.length) return `Também têm: ${outros.map(([nome]) => nome).join(", ")}.`;
});

confere("Com o mouse em cima, o botão escurece e cresce", async () => {
  const antes = lugar(doar).width;
  const [fundo, depois] = await comEstado(doar, "hover", () => [estilo(doar).backgroundColor, lugar(doar).width]);
  if (fundo !== cor("#17624a")) return `O fundo fica ${fundo}.`;
  if (depois <= antes + 1) return "Ele fica do mesmo tamanho.";
});

confere("O vizinho não sai do lugar", async () => {
  const vizinho = todos("button")[1];
  const antes = lugar(vizinho).left;
  const depois = await comEstado(doar, "hover", () => lugar(vizinho).left);
  if (Math.abs(depois - antes) > 0.5) return `Ele anda ${Math.round(Math.abs(depois - antes))}px.`;
});

for (const tela of [900, 360]) {
  confere(`Em uma tela de ${tela}px, a lupa tem 32px`, async () => {
    await largura(tela);
    const { width } = lugar(um(".lupa"));
    if (Math.round(width) !== 32) return `Ela tem ${Math.round(width)}px de largura.`;
  });

  confere(`Em uma tela de ${tela}px, o botão tem o tamanho do texto, em uma linha`, () => {
    const botao = um("button");
    const solto = botao.cloneNode(true);
    solto.style.cssText = "position: absolute; flex: none; white-space: nowrap; width: auto";
    document.body.append(solto);
    const [certo, achado] = [lugar(solto), lugar(botao)];
    solto.remove();
    if (Math.abs(certo.width - achado.width) > 2) return `Ele tem ${Math.round(achado.width)}px, e o texto pede ${Math.round(certo.width)}px.`;
  });

  confere(`Em uma tela de ${tela}px, o campo ocupa o resto`, () => {
    const [busca, lupa, campo, botao] = [".busca", ".lupa", "input", "button"].map((seletor) => lugar(um(seletor)));
    const certo = busca.width - lupa.width - botao.width - 16;
    if (Math.abs(campo.width - certo) > 2) return `Ele tem ${Math.round(campo.width)}px, e sobram ${Math.round(certo)}px para ele.`;
    if (botao.right > busca.right + 1) return "O botão saiu da linha.";
  });
}

confere("Mesmo sem espaço para todos, a lupa tem 32px", async () => {
  await largura(180);
  const { width } = lugar(um(".lupa"));
  await largura(900);
  if (Math.round(width) !== 32) return `Em uma tela de 180px, ela tem ${Math.round(width)}px de largura.`;
});

for (const [posicao, nome] of ["primeiro", "segundo"].entries()) {
  confere(`No ${nome} cartão, a etiqueta está no canto de cima, à direita`, () => {
    const cartao = todos(".cartao")[posicao];
    const [fora, dentro] = [lugar(cartao), lugar(cartao.querySelector(".etiqueta"))];
    const [alto, direita] = [dentro.top - fora.top, fora.right - dentro.right].map(Math.round);
    if (alto !== 10 || direita !== 10) return `Ela está a ${alto}px do alto e a ${direita}px da direita dele.`;
  });
}

confere("Os cartões continuam um embaixo do outro", () => {
  const [a, b] = todos(".cartao").map(lugar);
  if (b.top < a.bottom || a.left !== b.left) return "Eles saíram do lugar.";
});

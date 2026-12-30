const caixas = () => [um("nav"), um("main")].map(lugar);

for (const tela of [900, 600]) {
  confere(`Em uma tela de ${tela}px, o menu tem 200px e o conteúdo está ao lado`, async () => {
    await largura(tela);
    const [menu, conteudo] = caixas();
    if (conteudo.left < menu.right) return "O conteúdo não está ao lado do menu.";
    if (Math.round(menu.width) !== 200) return `O menu tem ${Math.round(menu.width)}px.`;
    if (Math.round(conteudo.left - menu.right) !== 24) return `Entre os dois há ${Math.round(conteudo.left - menu.right)}px.`;
  });

  confere(`Em uma tela de ${tela}px, o conteúdo vai até o fim`, () => {
    const sobra = Math.round(lugar(document.body).right - caixas()[1].right);
    if (sobra !== 0) return sobra > 0 ? `Sobram ${sobra}px.` : `Ele passa ${-sobra}px da página.`;
  });
}

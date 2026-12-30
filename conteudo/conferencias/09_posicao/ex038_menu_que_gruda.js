async function rolar(ate) {
  scrollTo({ top: ate, behavior: "instant" });
  await esperar(50);
}

confere("Sem rolar, o menu fica embaixo do título", async () => {
  await rolar(0);
  if (lugar(um("nav")).top < lugar(um("h1")).bottom) return "Ele está em cima do título.";
});

confere("Ao rolar, o menu gruda no alto da tela", async () => {
  await rolar(600);
  const topo = Math.round(lugar(um("nav")).top);
  if (topo !== 0) return `Rolei 600px, e ele foi parar a ${topo}px do alto.`;
});

for (const [onde, distancia] of [["Rolando a página", 600], ["No alto da página", 0]]) {
  confere(`${onde}, a ajuda está no canto de baixo`, async () => {
    await rolar(distancia);
    const { right, bottom } = lugar(um(".ajuda"));
    const [direita, baixo] = [document.documentElement.clientWidth - right, document.documentElement.clientHeight - bottom].map(Math.round);
    if (direita !== 20 || baixo !== 20) return `Ela está a ${direita}px da direita e a ${baixo}px de baixo da tela.`;
  });
}

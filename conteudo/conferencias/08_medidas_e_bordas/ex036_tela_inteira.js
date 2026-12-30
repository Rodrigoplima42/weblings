const capa = () => lugar(um(".capa"));

confere("A capa tem a altura da tela", () => {
  if (capa().height < innerHeight - 1) return `Ela tem ${Math.round(capa().height)}px, e a tela, ${innerHeight}px.`;
  if (capa().height > innerHeight + 1) return `Ela tem ${Math.round(capa().height)}px, mais que os ${innerHeight}px da tela.`;
});

confere("Não há espaço branco em volta dela", () => {
  const { left, top, width } = capa();
  if (left > 0 || top > 0) return `Há ${Math.round(left)}px à esquerda e ${Math.round(top)}px em cima.`;
  if (Math.round(width) < document.documentElement.clientWidth) return "Sobra espaço à direita.";
});

confere("A barra tem metade da largura", async () => {
  for (const tela of [900, 500]) {
    await largura(tela);
    const [barra, dentro] = [lugar(um(".barra")).width, lugar(um("h1")).width];
    if (Math.abs(barra - dentro / 2) > 2 && Math.abs(barra - capa().width / 2) > 2) return `Em uma tela de ${tela}px, ela tem ${Math.round(barra)}px.`;
  }
  await largura(900);
});

confere("Com muito texto, a capa cresce", () => {
  const texto = document.createElement("p");
  texto.style.height = "1000px";
  um(".capa").append(texto);
  const cabe = lugar(texto).bottom <= capa().bottom + 1;
  texto.remove();
  if (!cabe) return "Pus um texto comprido, e ele saiu por baixo dela.";
});

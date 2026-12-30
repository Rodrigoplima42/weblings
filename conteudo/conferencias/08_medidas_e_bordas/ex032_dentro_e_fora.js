const cartoes = () => todos(".cartao");

confere("O texto fica a 16px e a 24px da borda", () => {
  for (const cartao of cartoes()) {
    const { paddingTop, paddingRight, paddingBottom, paddingLeft } = estilo(cartao);
    const achado = [paddingTop, paddingRight, paddingBottom, paddingLeft].join(" ");
    if (achado !== "16px 24px 16px 24px") return `Em cima, à direita, embaixo e à esquerda: ${achado}.`;
  }
});

confere("Há 20px entre um cartão e o seguinte", () => {
  const [a, b, c] = cartoes().map(lugar);
  const espacos = [b.top - a.bottom, c.top - b.bottom].map(Math.round);
  if (espacos.some((espaco) => espaco !== 20)) return `Os espaços são de ${espacos.join("px e ")}px.`;
});

confere("O primeiro cartão começa junto do título", () => {
  const espaco = Math.round(lugar(cartoes()[0]).top - lugar(um("h1")).bottom);
  if (espaco !== 0) return `Há ${espaco}px entre eles.`;
});

confere("Os cartões ocupam a largura toda", () => {
  const sobra = Math.round(lugar(document.body).width - lugar(cartoes()[0]).width);
  if (sobra !== 0) return `Sobram ${sobra}px dos lados.`;
});

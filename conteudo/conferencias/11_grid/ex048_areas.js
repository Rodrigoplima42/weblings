const partes = () => Object.fromEntries(["header", "main", "nav", "footer"].map((nome) => [nome, lugar(um(nome))]));
const inteira = ({ left, right }) => {
  const site = lugar(um(".site"));
  return Math.abs(left - site.left) < 1 && Math.abs(right - site.right) < 1;
};

confere("O alto ocupa a largura toda", () => {
  if (!inteira(partes().header)) return `Ele tem ${Math.round(partes().header.width)}px, e a página, ${Math.round(lugar(um(".site")).width)}px.`;
});

confere("O menu está à esquerda, com 160px, embaixo do alto", () => {
  const { header, nav } = partes();
  if (nav.top < header.bottom) return "Ele não está embaixo do alto.";
  if (Math.round(nav.left) !== Math.round(header.left)) return "Ele não está à esquerda.";
  if (Math.round(nav.width) !== 160) return `Ele tem ${Math.round(nav.width)}px.`;
});

confere("O conteúdo está ao lado do menu", () => {
  const { main, nav } = partes();
  if (Math.abs(main.top - nav.top) > 1 || main.left < nav.right) return "Ele está em outro lugar.";
  if (Math.abs(main.right - lugar(um(".site")).right) > 1) return "Ele não vai até o fim da página.";
});

confere("O pé fica embaixo de tudo, na largura toda", () => {
  const { main, footer } = partes();
  if (footer.top < main.bottom) return "Ele não está embaixo do conteúdo.";
  if (!inteira(footer)) return `Ele tem ${Math.round(footer.width)}px.`;
});

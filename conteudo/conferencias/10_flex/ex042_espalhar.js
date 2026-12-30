const dentro = () => {
  const { left, right, top, bottom } = lugar(um(".topo"));
  return { left: left + 24, right: right - 24, meio: (top + bottom) / 2 };
};
const meio = ({ top, bottom }) => (top + bottom) / 2;

confere("O nome fica encostado à esquerda", () => {
  const sobra = Math.round(lugar(um(".nome")).left - dentro().left);
  if (sobra !== 0) return `Ele está a ${sobra}px do começo.`;
});

confere("O menu fica encostado à direita", () => {
  const sobra = Math.round(dentro().right - lugar(um("nav")).right);
  if (sobra !== 0) return `Sobram ${sobra}px depois dele.`;
});

confere("Os dois estão com o meio na mesma altura", () => {
  const [nome, menu] = [um(".nome"), um("nav")].map((alvo) => meio(lugar(alvo)));
  if (Math.abs(nome - menu) > 1.5) return `O meio do menu está ${Math.round(Math.abs(nome - menu))}px ${menu < nome ? "acima" : "abaixo"} do meio do nome.`;
});

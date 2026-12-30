const partes = () => [...um(".vazio").children].map(lugar);
const meioDosLados = ({ left, right }) => (left + right) / 2;

confere("Os três estão um embaixo do outro", () => {
  const [a, b, c] = partes();
  if (b.top < a.bottom - 1 || c.top < b.bottom - 1) return "Eles estão lado a lado.";
});

confere("Cada um está no meio, para os lados", () => {
  const meio = document.documentElement.clientWidth / 2;
  for (const parte of partes()) if (Math.abs(meioDosLados(parte) - meio) > 1.5) return `Um deles está ${Math.round(Math.abs(meioDosLados(parte) - meio))}px fora do meio.`;
});

confere("O conjunto está no meio da altura da tela", () => {
  const [a, , c] = partes();
  const [em_cima, embaixo] = [a.top, innerHeight - c.bottom].map(Math.round);
  if (Math.abs(em_cima - embaixo) > 2) return `Há ${em_cima}px em cima e ${embaixo}px embaixo.`;
});

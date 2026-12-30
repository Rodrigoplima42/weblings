const raiz = document.documentElement;
const naTela = () => Math.round(lugar(um("main")).bottom);

function fichas(espaco) {
  const dentro = lugar(um("main"));
  const [a, b] = todos(".ficha").map(lugar);
  if (Math.abs(a.top - b.top) > 1) return "Elas não couberam na mesma linha.";
  if (Math.abs(b.left - a.right - espaco) > 1) return `Entre elas há ${Math.round(b.left - a.right)}px.`;
  if (Math.abs(a.width - b.width) > 1) return `Elas têm ${Math.round(a.width)}px e ${Math.round(b.width)}px.`;
  if (Math.abs(b.right - dentro.right) > 1) return `Sobram ${Math.round(dentro.right - b.right)}px depois da segunda.`;
}

confere("O menu e o painel têm a altura da tela", () => {
  if (Math.abs(naTela() - innerHeight) > 1) return `Juntos, eles têm ${naTela()}px, e a tela, ${innerHeight}px.`;
});

confere("As duas fichas dividem a linha", () => fichas(20));

confere("Com outras medidas nas variáveis, continua certo", () => {
  raiz.style.cssText = "--alto: 100px; --espaco: 50px";
  const falha = Math.abs(naTela() - innerHeight) > 1 ? `Com o menu de 100px, os dois juntos têm ${naTela()}px.` : fichas(50);
  raiz.style.cssText = "";
  return falha;
});

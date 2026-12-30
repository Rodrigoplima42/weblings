const cartoes = () => todos(".cartao");

confere("Os três cartões estão na mesma linha", () => {
  const topos = cartoes().map((cartao) => Math.round(lugar(cartao).top));
  if (topos.length !== 3) return `A página devia ter 3 cartões, e tem ${topos.length}.`;
  if (new Set(topos).size > 1) return `Eles começam em alturas diferentes: ${topos.join("px, ")}px do alto da página.`;
});

confere("Há 16px entre um cartão e o seguinte", () => {
  const [a, b, c] = cartoes().map(lugar);
  const espacos = [b.left - a.right, c.left - b.right].map(Math.round);
  if (espacos[0] < 0) return "Eles ainda não estão lado a lado.";
  if (espacos.some((espaco) => espaco !== 16)) return `Os espaços são de ${espacos.join("px e ")}px.`;
});

confere("Em cada cartão, o preço fica embaixo do nome", () => {
  const errado = cartoes().find((cartao) => lugar(cartao.querySelector("p")).top < lugar(cartao.querySelector("h2")).bottom);
  if (errado) return `Em "${texto(errado.querySelector("h2"))}", o preço está ao lado do nome.`;
});

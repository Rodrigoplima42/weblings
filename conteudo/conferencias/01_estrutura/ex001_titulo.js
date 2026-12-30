confere("Há um título principal, e só um", () => {
  const quantos = todos("h1").length;
  if (quantos !== 1) return `Achei ${quantos} elementos h1. Um <h1> sem barra sempre abre um título novo.`;
});

confere('O título é só "Padaria da Ana"', () => {
  if (texto(um("h1")) !== "Padaria da Ana") return `O texto do primeiro h1 é "${texto(um("h1"))}".`;
});

confere("Os dois parágrafos estão fora do título", () => {
  const dentro = todos("h1 p").length;
  if (dentro > 0) return `${dentro} parágrafo(s) ficaram dentro do h1, e pegaram a letra dele.`;
  if (todos("p").length !== 2) return `A página devia ter 2 parágrafos, e tem ${todos("p").length}.`;
});

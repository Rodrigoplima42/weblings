const [comprar, aproveitar] = todos("button");
const raiz = document.documentElement;

confere("A variável --marca vale para a página inteira", () => {
  const valor = estilo(raiz).getPropertyValue("--marca").trim();
  if (!valor) return "No :root, ela não existe.";
  if (cor(valor) !== cor("#5b2a86")) return `No :root, ela vale ${valor}.`;
});

for (const [seletor, propriedade, nome] of [["header", "backgroundColor", "O alto"], ["a", "color", "O link"], ["button", "backgroundColor", "O botão"]]) {
  confere(`${nome} tem a cor da marca`, () => {
    const achada = estilo(um(seletor))[propriedade];
    if (achada !== cor("#5b2a86")) return `A cor é ${achada}.`;
  });
}

confere("Na promoção, o botão é vermelho", () => {
  if (estilo(aproveitar).backgroundColor !== cor("#b3261e")) return `Ele é ${estilo(aproveitar).backgroundColor}.`;
});

confere("Trocar a variável troca tudo de uma vez", () => {
  raiz.style.setProperty("--marca", "rgb(1, 2, 3)");
  const cores = [estilo(um("header")).backgroundColor, estilo(um("a")).color, estilo(comprar).backgroundColor];
  raiz.style.removeProperty("--marca");
  const parado = cores.findIndex((achada) => achada !== "rgb(1, 2, 3)");
  if (parado >= 0) return `Mudei a variável, e ${["o alto", "o link", "o botão"][parado]} continuou como estava.`;
});

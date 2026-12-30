const bloco = um(".contato");

confere("O link é da cor do texto em volta", () => {
  if (estilo(um("a")).color !== estilo(bloco).color) return `O link é ${estilo(um("a")).color}, e o texto, ${estilo(bloco).color}.`;
});

for (const [seletor, nome] of [["input", "O campo"], ["button", "O botão"]]) {
  confere(`${nome} usa a letra e o tamanho do bloco`, () => {
    const [meu, dele] = [estilo(um(seletor)), estilo(bloco)];
    if (meu.fontFamily !== dele.fontFamily) return `A letra dele é ${meu.fontFamily}.`;
    if (meu.fontSize !== dele.fontSize) return `A letra dele tem ${meu.fontSize}, e a do bloco, ${dele.fontSize}.`;
  });
}

confere("Se o bloco mudar, os três acompanham", () => {
  bloco.style.cssText = "color: rgb(1, 2, 3); font-size: 30px";
  const link = estilo(um("a")).color;
  const tamanhos = ["input", "button"].map((seletor) => estilo(um(seletor)).fontSize);
  bloco.style.cssText = "";
  if (link !== "rgb(1, 2, 3)") return "Mudei a cor do bloco, e o link ficou com a de antes.";
  if (tamanhos.some((tamanho) => tamanho !== "30px")) return "Mudei o tamanho no bloco, e o campo ou o botão ficou com o de antes.";
});

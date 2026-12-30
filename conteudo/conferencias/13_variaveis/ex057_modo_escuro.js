const pagina = () => [estilo(document.body).backgroundColor, estilo(document.body).color];
const emHex = [["claro", false, "#ffffff", "#1d2733"], ["escuro", true, "#121920", "#e4ebf1"]];
let cartaoClaro;

for (const [nome, ligado, fundo, letra] of emHex) {
  confere(`No modo ${nome}, o fundo e a letra estão certos`, async () => {
    await escuro(ligado);
    const [achado, escrita] = pagina();
    if (achado !== cor(fundo)) return `O fundo é ${achado}.`;
    if (escrita !== cor(letra)) return `A letra é ${escrita}.`;
  });

  confere(`No modo ${nome}, dá para ler o cartão e o link`, () => {
    const cartao = estilo(um(".cartao")).backgroundColor;
    if (!ligado) cartaoClaro = cartao;
    else if (cartao === cartaoClaro) return "O cartão continua com a cor do modo claro.";
    for (const [seletor, quem] of [[".cartao", "O texto do cartão"], ["a", "O link"]]) {
      if (contraste(um(seletor)) < 4.5) return `${quem} tem contraste ${contraste(um(seletor)).toFixed(1).replace(".", ",")}.`;
    }
  });
}

confere("Os campos do navegador acompanham", async () => {
  await escuro(true);
  const esquema = estilo(document.documentElement).colorScheme;
  await escuro(false);
  if (!esquema.includes("dark")) return `O color-scheme da página é "${esquema}".`;
  if (!esquema.includes("light")) return "Com só dark, os campos ficam escuros também no modo claro.";
});

const cartao = um("#aviso");
const botao = um("#destacar");

confere("Antes do clique, sem destaque", () => {
  if (cartao.classList.contains("destaque")) return "Ele já começa destacado.";
});

for (const [vez, ligado] of [["Um clique", true], ["Outro clique", false], ["Mais um", true]]) {
  confere(`${vez} ${ligado ? "põe" : "tira"} o destaque`, async () => {
    await clicar(botao);
    if (!cartao.classList.contains("cartao")) return `O cartão perdeu a class "cartao". Ele tem: "${cartao.className}".`;
    if (cartao.classList.contains("destaque") !== ligado) return ligado ? "Ele continua sem o destaque." : "Ele continua destacado.";
    const certo = ligado ? "Tirar destaque" : "Destacar";
    if (texto(botao) !== certo) return `O botão diz "${texto(botao)}", e devia dizer "${certo}".`;
  });
}

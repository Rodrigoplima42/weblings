const nomes = () => todos("#ofertas > li h3").map(texto).join(", ");
const avisoAparece = () => lugar(um("#vazio")).height > 0;
const buscar = (escrito) => digitar(um("#busca"), escrito);

for (const [escrito, certo] of [["", "Vaso de barro, Furadeira, Torto Arado"], ["FURA", "Furadeira"], ["livro", "Torto Arado"], ["bárro", "Vaso de barro"], ["piano", ""], ["a", "Vaso de barro, Furadeira, Torto Arado"]]) {
  confere(escrito ? `Buscar "${escrito}": ${certo || "nada, com o aviso"}` : "Sem busca, aparecem as três", () => {
    buscar(escrito);
    if (nomes() !== certo) return `Apareceu: ${nomes() || "nada"}.`;
    if (avisoAparece() !== !certo) return certo ? "O aviso de que não há nada continua na tela." : "O aviso não apareceu.";
  });
}

const retirar = (nome) => {
  const cartao = todos("#ofertas > li").find((li) => texto(li.querySelector("h3")) === nome);
  return [...(cartao?.querySelectorAll("button") ?? [])].find((botao) => texto(botao) === "Retirar");
};

confere('"Retirar" tira só a oferta dela, durante uma busca', async () => {
  buscar("ferramenta");
  if (!retirar("Furadeira")) return 'O cartão da furadeira não tem um botão "Retirar".';
  await clicar(retirar("Furadeira"));
  if (nomes() !== "") return `Com a busca ainda escrita, apareceu: ${nomes()}.`;
  buscar("");
  if (nomes() !== "Vaso de barro, Torto Arado") return `Apaguei a busca, e sobrou: ${nomes() || "nada"}.`;
});

confere("Depois disso, dá para retirar outra", async () => {
  if (!retirar("Torto Arado")) return 'O cartão do livro não tem um botão "Retirar".';
  await clicar(retirar("Torto Arado"));
  if (nomes() !== "Vaso de barro") return `Sobrou: ${nomes() || "nada"}.`;
});

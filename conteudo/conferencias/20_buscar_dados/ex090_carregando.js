const estado = () => texto(um("#estado"));
const noticias = () => todos("#noticias li").length;

function voltou() {
  if (um("#buscar").disabled) return "O botão continuou desligado.";
}

reabrir({ rede: { "noticias.json": { demora: 100 } } });

confere('Durante a espera, "Carregando..." e o botão desligado', async () => {
  await clicar(um("#buscar"));
  if (estado() !== "Carregando...") return `O estado é "${estado()}".`;
  if (!um("#buscar").disabled) return "O botão ainda pode ser clicado.";
});

confere("Quando chegam, as três aparecem, e o botão volta", async () => {
  await esperar(250);
  if (noticias() !== 3) return `Apareceram ${noticias()}.`;
  if (estado() !== "") return `O estado continua em "${estado()}".`;
  return voltou();
});

reabrir({ rede: { "noticias.json": { fora: true } } });

confere("Sem internet, a página avisa", async () => {
  await clicar(um("#buscar"));
  await esperar(120);
  if (estado() !== "Sem conexão. Tente de novo.") return `O estado é "${estado()}".`;
});

confere("E o botão volta a funcionar", voltou);

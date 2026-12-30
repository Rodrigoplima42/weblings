const carta = () => um("#carta").value;

confere("Na primeira visita, o campo está vazio", () => {
  if (carta() !== "") return `Ele começa com "${carta()}".`;
});

confere("O que se escreve fica guardado", () => {
  digitar(um("#carta"), "Querida Inês,");
  const valores = Object.values(guardado());
  if (!valores.length) return "Não há nada guardado.";
  if (!valores.includes("Querida Inês,")) return `Ficou guardado: ${valores.join(", ")}`;
});

reabrir();

confere("Ao abrir de novo, o rascunho volta", () => {
  if (carta() !== "Querida Inês,") return carta() ? `Voltou "${carta()}".` : "O campo voltou vazio.";
});

confere('"Apagar rascunho" esvazia o campo', async () => {
  await clicar(um("#apagar"));
  if (!um("#carta")) return "O campo sumiu da página.";
  if (carta() !== "") return "O texto continua lá.";
});

reabrir();

confere("Depois de apagar, ele não volta", () => {
  if (carta() !== "") return `Abri de novo, e voltou "${carta()}".`;
});

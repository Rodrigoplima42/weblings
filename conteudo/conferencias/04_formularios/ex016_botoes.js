const botao = (nome) => todos("button, input[type=submit], input[type=button], input[type=reset]").find((alvo) => (texto(alvo) || alvo.value) === nome);
let envios = 0;
addEventListener("submit", () => envios++);

confere('"Ver exemplo" não envia nem apaga', async () => {
  digitar(um('[name="titulo"]'), "Capitães da Areia");
  envios = 0;
  await clicar(botao("Ver exemplo"));
  if (envios) return "Cliquei nele, e o formulário foi enviado.";
  if (um('[name="titulo"]').value !== "Capitães da Areia") return "Cliquei nele, e o título sumiu.";
});

confere('"Enviar" envia o formulário', async () => {
  envios = 0;
  await clicar(botao("Enviar"));
  if (envios !== 1) return botao("Enviar").form ? "Cliquei, e nada foi enviado." : "Ele não pertence a nenhum formulário.";
});

confere('"Limpar" esvazia o campo, sem enviar', async () => {
  envios = 0;
  await clicar(botao("Limpar"));
  if (envios) return "Ele enviou o formulário.";
  if (um('[name="titulo"]').value !== "") return `Cliquei nele, e o título continuou lá.`;
});

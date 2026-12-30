const campo = (nome) => um(`[name="${nome}"]`);
const tentar = () => enviar(um("#conta"));

confere("Senhas diferentes: não envia, e diz o motivo", async () => {
  digitar(campo("senha"), "jabuti42");
  digitar(campo("outra"), "jabuti24");
  if (await tentar()) return "O formulário foi enviado.";
  if (campo("outra").validationMessage !== "As senhas são diferentes") return `O segundo campo diz "${campo("outra").validationMessage}".`;
});

confere("Ao corrigir o segundo campo, envia", async () => {
  digitar(campo("outra"), "jabuti42");
  if (!(await tentar())) return `Continua barrado: "${campo("outra").validationMessage}".`;
});

confere("Ao mudar só o primeiro, volta a barrar", async () => {
  digitar(campo("senha"), "tamandua7");
  if (await tentar()) return "Ele foi enviado com as senhas diferentes.";
});

confere("Ao corrigir pelo primeiro campo, envia", async () => {
  digitar(campo("senha"), "jabuti42");
  if (!(await tentar())) return `Continua barrado: "${campo("outra").validationMessage}".`;
});

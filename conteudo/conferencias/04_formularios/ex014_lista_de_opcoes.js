const cidade = () => um('[name="cidade"]');
const opcao = (nome) => [...cidade().options].find((escolha) => texto(escolha) === nome);

confere('A lista começa em "Escolha uma cidade"', () => {
  const primeira = texto(cidade().selectedOptions[0]);
  if (primeira !== "Escolha uma cidade") return `Ela começa em "${primeira}".`;
});

confere("Sem escolher, o formulário não é enviado", async () => {
  if (await enviar(um("form"))) return `Ele foi enviado, com a cidade "${cidade().value}".`;
});

for (const [nome, sigla] of [["Aracaju", "AJU"], ["Belém", "BEL"], ["Curitiba", "CWB"]]) {
  confere(`${nome} é enviada como ${sigla}`, () => {
    if (!opcao(nome)) return "Não achei essa cidade na lista.";
    if (opcao(nome).value !== sigla) return `Ela é enviada como "${opcao(nome).value}".`;
  });
}

confere("Com a cidade escolhida, o formulário é enviado", async () => {
  cidade().value = opcao("Belém").value;
  if (!(await enviar(um("form")))) return "O navegador não deixou enviar.";
});

confere("O recado tem 4 linhas à mostra e começa vazio", () => {
  const recado = um('[name="recado"]');
  if (recado?.localName !== "textarea") return `Ele é um ${recado?.localName}, que só tem uma linha.`;
  if (recado.rows !== 4) return `Ele mostra ${recado.rows} linhas.`;
  if (recado.value !== "") return "Ele começa com espaços dentro.";
});

const campo = (nome) => um(`[name="${nome}"]`);

for (const [nome, rotulo, valor, aceita] of [
  ["apelido", "Apelido", "", false],
  ["apelido", "Apelido", "Bia", true],
  ["cep", "CEP", "", false],
  ["cep", "CEP", "30110-012", true],
  ["cep", "CEP", "30110012", false],
  ["cep", "CEP", "3011A-012", false],
  ["cep", "CEP", "130110-0123", false],
  ["site", "Site", "", true],
  ["site", "Site", "https://bia.example", true],
  ["site", "Site", "meu site", false],
]) {
  confere(`${rotulo} ${valor ? `"${valor}"` : "vazio"}: ${aceita ? "aceita" : "recusa"}`, () => {
    digitar(campo(nome), valor);
    if (campo(nome).checkValidity() !== aceita) return aceita ? "O campo recusou." : "O campo aceitou.";
  });
}

// O navegador só conta o tamanho do que uma pessoa digitou, e não do que um script escreveu.
confere("O apelido tem de 3 a 12 letras", () => {
  const { minLength, maxLength } = campo("apelido");
  if (minLength !== 3) return minLength < 0 ? "Ele não tem um tamanho mínimo." : `O mínimo dele é ${minLength}.`;
  if (maxLength !== 12) return maxLength < 0 ? "Ele não tem um tamanho máximo." : `O máximo dele é ${maxLength}.`;
});

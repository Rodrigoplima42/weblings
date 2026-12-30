const campo = (nome) => um(`[name="${nome}"]`);

for (const [nome, rotulo, tipo] of [["dia", "Dia", "date"], ["pessoas", "Pessoas", "number"], ["senha", "Senha do clube", "password"]]) {
  confere(`"${rotulo}" tem o tipo certo`, () => {
    if (!campo(nome)) return `Não achei o campo com name="${nome}".`;
    if (campo(nome).type !== tipo) return `O tipo dele é "${campo(nome).type}".`;
  });
}

confere("As pessoas começam em 2", () => {
  if (campo("pessoas").value !== "2") return `Ele começa com "${campo("pessoas").value}".`;
});

for (const [valor, aceita] of [["1", true], ["8", true], ["0", false], ["9", false]]) {
  confere(`${valor} ${valor === "1" ? "pessoa" : "pessoas"}: ${aceita ? "aceita" : "recusa"}`, () => {
    const antes = campo("pessoas").value;
    digitar(campo("pessoas"), valor);
    const valido = campo("pessoas").checkValidity();
    digitar(campo("pessoas"), antes);
    if (valido !== aceita) return aceita ? "O campo recusou." : "O campo aceitou.";
  });
}

for (const [name, nome] of [["nome", "Nome"], ["email", "E-mail"]]) {
  confere(`O rótulo "${nome}" leva ao campo dele`, () => {
    const campo = um(`input[name="${name}"]`);
    if (!campo) return `Não achei o campo com name="${name}".`;
    const rotulo = todos("label").find((label) => texto(label) === nome);
    if (!rotulo) return `Não achei um label com o texto "${nome}".`;
    if (rotulo.control === campo) return;
    if (rotulo.control) return "Ele leva a outro campo.";
    return rotulo.htmlFor ? `O for dele é "${rotulo.htmlFor}", e o id do campo é "${campo.id}".` : "Ele não diz a que campo pertence: falta o for.";
  });
}

confere("O campo de e-mail é do tipo e-mail", () => {
  const tipo = um('input[name="email"]')?.type;
  if (tipo !== "email") return `O tipo dele é "${tipo}".`;
});

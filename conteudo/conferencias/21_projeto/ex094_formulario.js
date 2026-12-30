const campo = (nome) => um(`#nova [name="${nome}"]`);

confere('O formulário está na parte "Oferecer algo"', () => {
  if (!um("#oferecer form#nova")) return 'Não achei um form com o id "nova" dentro dela.';
});

for (const [name, rotulo] of [["nome", "O que é"], ["tipo", "Tipo"], ["dono", "Seu nome"]]) {
  confere(`"${rotulo}" tem um rótulo e é obrigatório`, () => {
    if (!campo(name)) return `Não achei um campo com name="${name}".`;
    if (!texto(campo(name).labels?.[0]).startsWith(rotulo)) return `Nenhum rótulo "${rotulo}" está ligado a ele.`;
    if (!campo(name).required) return "Ele não é obrigatório.";
  });
}

confere('"O que é" aceita até 40 letras', () => {
  if (campo("nome")?.maxLength !== 40) return campo("nome")?.maxLength > 0 ? `O limite dele é ${campo("nome").maxLength}.` : "Ele não tem um limite.";
});

confere('A lista de tipos começa em "Escolha", que não vale', () => {
  const opcoes = [...(campo("tipo")?.options ?? [])];
  if (opcoes.map(texto).join() !== "Escolha,Livro,Planta,Ferramenta") return `As opções são: ${opcoes.map(texto).join(", ") || "nenhuma"}.`;
  if (campo("tipo").value !== "") return `Sem escolher, ela já envia "${campo("tipo").value}".`;
});

confere("Preenchido, ele envia os três dados", async () => {
  if (!campo("nome") || !campo("tipo") || !campo("dono")) return "Ainda falta um dos campos.";
  digitar(campo("nome"), "Rede");
  campo("tipo").selectedIndex = 3;
  digitar(campo("dono"), "Davi");
  const dados = JSON.stringify(Object.fromEntries(new FormData(um("#nova"))));
  if (dados !== '{"nome":"Rede","tipo":"Ferramenta","dono":"Davi"}') return `Os dados são ${dados}.`;
  const botao = um("#nova button");
  if (texto(botao) !== "Pôr no mural") return 'Não achei o botão "Pôr no mural".';
  if (botao.type !== "submit") return "O botão não envia o formulário.";
});

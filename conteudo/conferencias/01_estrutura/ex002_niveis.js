const esperados = [["Receitas da vó", 1], ["Bolos", 2], ["Bolo de fubá", 3], ["Bolo de cenoura", 3], ["Sopas", 2], ["Sopa de abóbora", 3]];

confere("Os seis títulos continuam na página, na mesma ordem", () => {
  const achados = todos("h1, h2, h3, h4, h5, h6").map(texto);
  if (achados.join() !== esperados.map(([nome]) => nome).join()) return `Achei estes: ${achados.join(", ")}.`;
});

for (const [nome, nivel] of esperados) {
  confere(`"${nome}" é um h${nivel}`, () => {
    const titulo = todos("h1, h2, h3, h4, h5, h6").find((elemento) => texto(elemento) === nome);
    if (!titulo) return "Não achei um título com esse texto.";
    if (titulo.localName !== `h${nivel}`) return `Ele é um ${titulo.localName}.`;
  });
}

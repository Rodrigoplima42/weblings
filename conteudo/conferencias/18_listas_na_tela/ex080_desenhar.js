const nomes = () => todos("#convidados li").map(texto);

function certo(esperados) {
  if (nomes().join() !== esperados.join()) return `A lista tem: ${nomes().join(", ") || "nada"}.`;
  if (texto(um("#total")) !== `${esperados.length} na festa`) return `Há ${esperados.length} pessoas, e a linha de cima diz "${texto(um("#total"))}".`;
}

confere("Começa com Bento e Clara", () => certo(["Bento", "Clara"]));

confere("Com mais um, cada pessoa aparece uma vez", async () => {
  await clicar(um("#chamar"));
  return certo(["Bento", "Clara", "Dora"]);
});

confere("Com a fila toda, continua certo", async () => {
  for (let i = 0; i < 4; i++) await clicar(um("#chamar"));
  return certo(["Bento", "Clara", "Dora", "Elias", "Flora"]);
});

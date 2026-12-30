const achadas = () => todos("#cidades li").map(texto).join(", ");
const vazioAparece = () => !um("#vazio").hidden && lugar(um("#vazio")).height > 0;

for (const [busca, certo] of [
  ["", "São Luís, São Paulo, Belém, Goiânia, Maceió"],
  ["São P", "São Paulo"],
  ["sao", "São Luís, São Paulo"],
  ["LUIS", "São Luís"],
  ["  belem ", "Belém"],
  ["xyz", ""],
  ["goiania", "Goiânia"],
  ["ma", "Maceió"],
]) {
  confere(busca ? `"${busca}": ${certo || "nenhuma"}` : "Sem busca, aparecem todas", () => {
    digitar(um("#busca"), busca);
    if (achadas() !== certo) return `Apareceu: ${achadas() || "nada"}.`;
    if (vazioAparece() !== (certo === "")) return certo ? "O aviso de que não há nenhuma continua na tela." : "A lista ficou vazia, sem nenhum aviso.";
  });
}

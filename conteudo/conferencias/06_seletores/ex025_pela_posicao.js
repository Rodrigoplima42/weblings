const linhas = () => todos("tbody tr");
const listrada = (linha) => estilo(linha).backgroundColor === cor("#e8eef5");
const listras = () => linhas().map((linha) => (listrada(linha) ? "escura" : "clara")).join(", ");

confere("As linhas pares têm o fundo escuro, e as ímpares, não", () => {
  if (listras() !== "clara, escura, clara, escura, clara") return `Estão assim: ${listras()}.`;
});

confere("A linha dos títulos não tem fundo", () => {
  if (listrada(um("thead tr"))) return "Ela também ganhou o fundo.";
});

const negritos = () => linhas().filter((linha) => Number(estilo(linha).fontWeight) >= 600).map((linha) => texto(linha.cells[0]));

confere("Só o total está em negrito", () => {
  if (negritos().join() !== "Total") return `Em negrito: ${negritos().join(", ") || "nenhuma"}.`;
});

confere("Com uma linha a mais, continua certo", () => {
  linhas()[4].before(linhas()[0].cloneNode(true));
  if (listras() !== "clara, escura, clara, escura, clara, escura") return `Ficou assim: ${listras()}.`;
  if (negritos().join() !== "Total") return `Em negrito: ${negritos().join(", ")}.`;
});

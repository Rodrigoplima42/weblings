const nomes = ["Peixes", "Aves", "Répteis"];
const marcadas = () => todos(".abas button").filter((aba) => aba.getAttribute("aria-pressed") === "true").map((aba) => texto(aba.querySelector("b")));

async function verAba(posicao, alvo) {
  await clicar(alvo);
  if (texto(um("#titulo")) !== nomes[posicao]) return `O título ficou "${texto(um("#titulo"))}".`;
  if (marcadas().join() !== nomes[posicao]) return `Ficou marcado: ${marcadas().join(", ") || "nada"}.`;
}

for (const posicao of [1, 2, 0]) {
  confere(`Um clique em "${nomes[posicao]}" mostra essa aba`, () => verAba(posicao, todos(".abas button")[posicao]));
}

confere("Um clique no emoji das aves também funciona", () => verAba(1, todos(".abas span")[1]));

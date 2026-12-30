const perguntas = ["Quantos livros posso levar?", "Posso renovar pela internet?"];
const acha = (pergunta) => todos("details").find((conjunto) => texto(conjunto.querySelector("summary")) === pergunta);

for (const [posicao, pergunta] of perguntas.entries()) {
  confere(`"${pergunta}" começa ${posicao === 0 ? "aberta" : "fechada"}`, () => {
    if (!acha(pergunta)) return "Não achei um details com um summary com essa pergunta.";
    if (!acha(pergunta).querySelector("p")) return "A resposta não está dentro dele.";
    if (acha(pergunta).open !== (posicao === 0)) return `Ela começa ${acha(pergunta).open ? "aberta" : "fechada"}.`;
  });
}

confere("Um clique na pergunta abre a resposta, e outro fecha", async () => {
  const conjunto = acha(perguntas[1]);
  if (!conjunto) return "Não achei a segunda dúvida.";
  await clicar(conjunto.querySelector("summary"));
  if (!conjunto.open) return "Cliquei, e ela não abriu.";
  await clicar(conjunto.querySelector("summary"));
  if (conjunto.open) return "Cliquei de novo, e ela não fechou.";
});

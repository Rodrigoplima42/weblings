const [piscina, agua, festa] = todos("p");

confere("Os dois avisos têm o fundo amarelo", () => {
  for (const aviso of [piscina, agua]) {
    if (estilo(aviso).backgroundColor !== cor("#ffe9a8")) return `"${texto(aviso)}" não tem.`;
  }
});

confere("Só o aviso urgente tem a letra vermelha", () => {
  if (estilo(agua).color !== cor("#b3261e")) return "A letra dele não está vermelha.";
  if (estilo(piscina).color === cor("#b3261e")) return "O aviso da piscina também ficou vermelho.";
});

confere("O rodapé tem a letra pequena", () => {
  if (estilo(um("#rodape")).fontSize !== "13px") return `Ela tem ${estilo(um("#rodape")).fontSize}.`;
});

confere("A notícia da festa ficou como estava", () => {
  if (estilo(festa).backgroundColor === cor("#ffe9a8") || estilo(festa).fontSize === "13px") return "Uma das regras pegou esse parágrafo também.";
});

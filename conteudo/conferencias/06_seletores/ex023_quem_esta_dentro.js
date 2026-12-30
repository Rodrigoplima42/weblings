confere("Os links do menu são brancos e sem sublinhado", () => {
  for (const link of todos("nav a")) {
    if (estilo(link).color !== cor("white")) return `A cor de "${texto(link)}" é ${estilo(link).color}.`;
    if (estilo(link).textDecorationLine !== "none") return `"${texto(link)}" está sublinhado.`;
  }
});

confere("O link do texto voltou a ser azul e sublinhado", () => {
  const link = um("p a");
  if (estilo(link).color === cor("white")) return "Ele continua branco, no fundo branco.";
  if (estilo(link).textDecorationLine !== "underline") return "Ele está sem o sublinhado.";
});

confere("Só o item de fora da lista tem a borda", () => {
  if (estilo(um(".principal > li")).borderLeftWidth !== "6px") return "O item de fora ficou sem ela.";
  const dentro = todos(".principal li li").filter((li) => estilo(li).borderLeftWidth !== "0px");
  if (dentro.length) return `Também têm a borda: ${dentro.map(texto).join(", ")}.`;
});

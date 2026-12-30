const nome = (alvo) => (alvo.getAttribute("aria-label") ?? alvo.title ?? "").trim() || texto(alvo);

confere("Os três controles são botões", () => {
  const outros = todos(".controle").filter((alvo) => alvo.localName !== "button");
  if (todos(".controle").length !== 3) return `Achei ${todos(".controle").length} elementos com a class controle.`;
  if (outros.length) return `Ainda há: ${outros.map((alvo) => alvo.localName).join(", ")}.`;
});

confere("O Tab chega em todos", () => {
  const sem = todos(".controle").filter((alvo) => alvo.tabIndex < 0).length;
  if (sem) return `${sem} deles não recebem o foco do teclado.`;
});

for (const [posicao, certo, desenho] of [[0, "Voltar", "⏮"], [1, "Tocar", "▶"], [2, "Avançar", "⏭"]]) {
  confere(`O ${posicao + 1}º se chama "${certo}" e mostra ${desenho}`, () => {
    const alvo = todos(".controle")[posicao];
    if (!alvo) return "Não achei esse controle.";
    if (nome(alvo) !== certo) return `O leitor de tela diz "${nome(alvo)}".`;
    if (!alvo.textContent.includes(desenho)) return "O desenho sumiu.";
  });
}

const aberturas = () => texto(um("#aberturas"));

confere("Um clique no cartão abre os detalhes", async () => {
  await clicar(um(".cartao p"));
  if (aberturas() !== "1") return `As aberturas estão em ${aberturas()}, e deviam estar em 1.`;
});

confere('"Apagar" tira o cartão, sem abrir', async () => {
  const antes = aberturas();
  await clicar(um(".apagar"));
  if (um(".cartao")) return "O cartão continua na página.";
  if (aberturas() !== antes) return `As aberturas foram de ${antes} para ${aberturas()}.`;
});

confere('"Regras" mostra as regras, sem sair da página', async () => {
  let saiu;
  addEventListener("click", (evento) => (saiu = !evento.defaultPrevented), { capture: false, once: true });
  // Se o clique não chega até aqui em cima, ninguém o impediu de abrir o link.
  const clique = new MouseEvent("click", { bubbles: true, cancelable: true });
  um("#ver-regras").dispatchEvent(clique);
  await esperar(5);
  if (um("#regras").hidden) return "As regras continuam escondidas.";
  if (saiu ?? !clique.defaultPrevented) return "O navegador ia para regras.html.";
});

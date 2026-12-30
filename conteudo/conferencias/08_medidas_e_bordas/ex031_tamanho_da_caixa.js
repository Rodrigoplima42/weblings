confere("O painel tem 300px ao todo", () => {
  const { width } = lugar(um(".painel"));
  if (Math.round(width) !== 300) return `Ele tem ${Math.round(width)}px.`;
});

confere("O campo ocupa todo o espaço de dentro, sem sair", () => {
  const [painel, campo] = [lugar(um(".painel")), lugar(um("input"))];
  const sobra = Math.round(painel.right - 24 - campo.right);
  if (sobra < 0) return `Ele passa ${-sobra}px do espaço de dentro do painel.`;
  if (sobra > 0) return `Faltam ${sobra}px para ele chegar ao fim.`;
});

confere("O espaço e as bordas continuam lá", () => {
  if (estilo(um(".painel")).paddingLeft !== "20px" || estilo(um(".painel")).borderLeftWidth !== "4px") return "O painel mudou de espaço ou de borda.";
  if (estilo(um("input")).paddingLeft !== "10px" || estilo(um("input")).borderLeftWidth !== "2px") return "O campo mudou de espaço ou de borda.";
});

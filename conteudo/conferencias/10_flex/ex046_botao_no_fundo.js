const planos = () => todos(".plano").map(lugar);
const botoes = () => todos(".plano button").map(lugar);

function alinhados() {
  const [a, b] = botoes();
  if (Math.abs(a.bottom - b.bottom) > 1) return `Um termina ${Math.round(Math.abs(a.bottom - b.bottom))}px acima do outro.`;
}

confere("Os dois cartões têm a mesma altura", () => {
  const [a, b] = planos().map(({ height }) => Math.round(height));
  if (Math.abs(a - b) > 1) return `Eles têm ${a}px e ${b}px.`;
});

confere("Os botões estão na mesma altura", alinhados);

confere("Eles ficam no fundo, dentro do cartão", () => {
  for (const [i, plano] of planos().entries()) {
    const sobra = Math.round(plano.bottom - botoes()[i].bottom);
    if (sobra < 10 || sobra > 20) return `No ${i + 1}º cartão, há ${sobra}px embaixo do botão.`;
  }
});

confere("Com um texto maior, continuam alinhados", () => {
  const p = todos(".plano p")[1];
  const antes = p.textContent;
  p.textContent = antes.repeat(3);
  const falha = alinhados() ?? (lugar(todos(".plano button")[1]).top < lugar(p).bottom ? "O texto passou por cima do botão." : undefined);
  p.textContent = antes;
  return falha;
});

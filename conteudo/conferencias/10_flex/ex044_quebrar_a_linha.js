const etiquetas = () => todos(".etiquetas li").map(lugar);
const linhas = () => [...new Set(etiquetas().map(({ top }) => Math.round(top)))];

confere("O texto de cada etiqueta cabe em uma linha", () => {
  const alta = todos(".etiquetas li").find((li) => {
    const solta = document.createElement("span");
    solta.textContent = "x";
    li.append(solta);
    const uma = lugar(solta).height;
    solta.remove();
    return lugar(li).height > uma * 1.8 + 8;
  });
  if (alta) return `"${texto(alta)}" está quebrada em mais de uma.`;
});

confere("As etiquetas ocupam mais de uma linha", () => {
  if (linhas().length < 2) return "Estão todas na mesma.";
});

confere("Nenhuma passa da caixa", () => {
  const fim = lugar(um(".etiquetas")).right;
  const passa = Math.max(...etiquetas().map(({ right }) => right)) - fim;
  if (passa > 1) return `A última passa ${Math.round(passa)}px.`;
});

confere("Há 8px entre elas, nas duas direções", () => {
  const lista = etiquetas();
  const aoLado = lista.findIndex(({ top }, i) => i > 0 && Math.abs(top - lista[i - 1].top) < 1);
  if (aoLado > 0) {
    const espaco = Math.round(lista[aoLado].left - lista[aoLado - 1].right);
    if (espaco !== 8) return `Para os lados, há ${espaco}px.`;
  }
  if (linhas().length < 2) return "Ainda não há uma segunda linha para medir.";
  const entre = Math.round(linhas()[1] - linhas()[0] - lista[0].height);
  if (Math.abs(entre - 8) > 1) return `Entre as linhas, há ${entre}px.`;
});

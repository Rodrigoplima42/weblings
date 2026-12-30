const links = () => todos(".menu a").map(lugar);

for (const tela of [360, 699, 700, 900]) {
  const estreita = tela < 700;
  confere(`Em uma tela de ${tela}px, os links estão ${estreita ? "um embaixo do outro" : "lado a lado"}`, async () => {
    await largura(tela);
    const [a, b, c] = links();
    if (estreita && (b.top < a.bottom || c.top < b.bottom)) return "Eles estão lado a lado.";
    if (!estreita && (Math.abs(a.top - b.top) > 1 || Math.abs(b.top - c.top) > 1)) return "Eles estão em linhas diferentes.";
    const menu = lugar(um(".menu"));
    if (estreita && links().some(({ width }) => Math.abs(width - menu.width) > 1)) return "Eles não ocupam a largura toda.";
    const espaco = Math.round(estreita ? b.top - a.bottom : b.left - a.right);
    if (!estreita && espaco !== 8) return `Há ${espaco}px entre eles.`;
  });

  confere(`Em uma tela de ${tela}px, cada link tem pelo menos 44px de altura`, () => {
    const menor = Math.min(...links().map(({ height }) => height));
    if (menor < 43.5) return `O menor tem ${Math.round(menor)}px.`;
  });
}

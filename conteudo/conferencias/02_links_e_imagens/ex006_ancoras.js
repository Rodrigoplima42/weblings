for (const [nome, destino] of [["Pratos", "Pratos"], ["Bebidas", "Bebidas"], ["Doces", "Doces"], ["Voltar ao topo", "Cardápio"]]) {
  confere(`"${nome}" leva ao título "${destino}"`, () => {
    const href = todos("a").find((a) => texto(a) === nome)?.getAttribute("href");
    if (!href) return "Não achei esse link, ou ele está sem o href.";
    if (!href.startsWith("#")) return `Ele leva a "${href}", que é outra página.`;
    const alvo = document.getElementById(href.slice(1));
    if (!alvo) return `Ele procura id="${href.slice(1)}", e ninguém na página tem esse id.`;
    if (texto(alvo) !== destino) return `Ele leva a outro lugar: "${texto(alvo).slice(0, 40)}".`;
  });
}

confere("Nenhum id se repete", () => {
  const ids = todos("[id]").map(({ id }) => id);
  const repetido = ids.find((id, posicao) => ids.indexOf(id) !== posicao);
  if (repetido) return `Há mais de um id="${repetido}".`;
});

const oferta = () => um("#ofertas li");

confere("A página não tem margem em volta, e a letra é sem serifa", () => {
  if (Math.round(lugar(um("header")).left) !== 0 || Math.round(lugar(um("header")).top) !== 0) return "Há um espaço branco em volta do header.";
  const letra = estilo(document.body).fontFamily;
  if (/^["']?(times|georgia|serif)/i.test(letra)) return `A letra é ${letra}.`;
});

confere("O header usa a variável --marca", () => {
  const raiz = document.documentElement;
  if (!estilo(raiz).getPropertyValue("--marca").trim()) return "No :root, ela não existe.";
  raiz.style.setProperty("--marca", "rgb(1, 2, 3)");
  const fundo = estilo(um("header")).backgroundColor;
  raiz.style.removeProperty("--marca");
  if (fundo !== "rgb(1, 2, 3)") return "Mudei a variável, e o fundo do header continuou igual.";
});

for (const [seletor, nome] of [["header h1", "o título"], ["header a", "o link"]]) {
  confere(`No header, dá para ler ${nome}`, () => {
    const achado = contraste(um(seletor));
    if (achado < 4.5) return `O contraste é ${(Math.floor(achado * 10) / 10).toFixed(1).replace(".", ",")}.`;
  });
}

for (const [tela, certa] of [[1200, 960], [400, 400]]) {
  confere(`Em uma tela de ${tela}px, o main ${certa === tela ? "ocupa a largura toda" : `tem ${certa}px e fica no meio`}`, async () => {
    await largura(tela);
    const [main, titulo] = [lugar(um("main")), lugar(um("main h2"))];
    const cabe = Math.min(certa, document.documentElement.clientWidth); // a barra de rolagem ocupa um pouco da tela
    if (Math.abs(main.width - cabe) > 1) return `Ele tem ${Math.round(main.width)}px.`;
    const [antes, depois] = [main.left, document.documentElement.clientWidth - main.right];
    if (Math.abs(antes - depois) > 1) return `Há ${Math.round(antes)}px à esquerda e ${Math.round(depois)}px à direita.`;
    if (Math.abs(titulo.left - main.left - 16) > 1) return `O conteúdo está a ${Math.round(titulo.left - main.left)}px da beira dele.`;
  });
}

confere("As ofertas não têm bolinhas nem recuo", () => {
  if (estilo(oferta()).listStyleType !== "none") return "As bolinhas ainda aparecem.";
  const recuo = Math.round(lugar(oferta()).left - lugar(um("main h2")).left);
  if (recuo !== 0) return `Elas começam ${recuo}px depois do título.`;
});

confere("Cada oferta tem 16px por dentro e um fundo próprio", () => {
  const { paddingTop, paddingLeft, backgroundColor } = estilo(oferta());
  if (paddingTop !== "16px" || paddingLeft !== "16px") return `O espaço de dentro é ${paddingTop} em cima e ${paddingLeft} do lado.`;
  if (backgroundColor === "rgba(0, 0, 0, 0)" || backgroundColor === estilo(document.body).backgroundColor) return "O fundo é igual ao da página.";
  if (contraste(um("#ofertas p")) < 4.5) return "O texto delas está difícil de ler.";
});

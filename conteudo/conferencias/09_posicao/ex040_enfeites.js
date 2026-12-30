const pedaco = (alvo, qual) => getComputedStyle(alvo, `::${qual}`);
const conteudo = (alvo, qual) => {
  const valor = pedaco(alvo, qual).content;
  return valor === "none" || valor === "normal" ? "" : valor.replace(/^"|"$/g, "");
};

confere("A frase tem “ antes e ” depois", () => {
  const [antes, depois] = ["before", "after"].map((qual) => conteudo(um("blockquote"), qual));
  if (antes !== "“") return antes ? `Antes dela aparece ${antes}.` : "Não há nada antes dela.";
  if (depois !== "”") return depois ? `Depois dela aparece ${depois}.` : "Não há nada depois dela.";
});

confere("Cada item tem uma estrela laranja antes", () => {
  for (const item of todos("li")) {
    if (!conteudo(item, "before").includes("★")) return `"${texto(item)}" está sem ela.`;
    if (pedaco(item, "before").color !== cor("#f0913a")) return `A estrela é ${pedaco(item, "before").color}.`;
  }
});

confere("O texto dos itens continua preto", () => {
  if (estilo(um("li")).color !== cor("black")) return `Ele está ${estilo(um("li")).color}.`;
});

confere("A lista está sem as bolinhas", () => {
  if (estilo(um("li")).listStyleType !== "none") return "Elas ainda aparecem.";
});

confere("O HTML não mudou", () => {
  if (um("blockquote").textContent !== "Viver é muito perigoso" || um("li").textContent !== "Grande Sertão: Veredas") return "Os enfeites deviam ficar só no CSS.";
});

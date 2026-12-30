confere("O alto tem o título e o link", () => {
  if (texto(um("header h1")) !== "Mural de trocas") return 'Não achei o h1 "Mural de trocas" dentro de um header.';
  const link = um("header a");
  if (texto(link) !== "Oferecer algo") return 'Não achei o link "Oferecer algo" no header.';
  if (link.getAttribute("href") !== "#oferecer") return `O link leva a "${link.getAttribute("href")}".`;
});

confere("O main tem as duas partes, com os títulos", () => {
  const titulos = todos("main > section > h2").map(texto);
  if (titulos.join("|") !== "No mural|Oferecer algo") return `Achei estes h2 nas section do main: ${titulos.join(", ") || "nenhum"}.`;
  if (texto(um("#oferecer h2")) !== "Oferecer algo") return 'A segunda section não tem o id "oferecer".';
});

confere("As três ofertas estão na lista", () => {
  if (!um("ul#ofertas")) return 'Não achei uma ul com o id "ofertas".';
  if (!um("main ul#ofertas")) return "A lista está fora do main.";
  const achadas = todos("#ofertas > li").map((li) => `${texto(li.querySelector("h3"))}: ${texto(li.querySelector("p"))}`);
  const certas = ["Vaso de barro: Planta, com Bia", "Furadeira: Ferramenta, com Seu Raul", "Torto Arado: Livro, com Inês"];
  if (achadas.join("|") !== certas.join("|")) return `Li assim: ${achadas.join(" / ") || "nada"}.`;
});

confere("O pé tem a última frase", () => {
  if (texto(um("footer p")) !== "Feito pelos vizinhos da Rua do Sol.") return "Não achei a frase em um p dentro de um footer.";
});

confere("Não sobrou nenhuma div", () => {
  if (um("div")) return `Ainda há ${todos("div").length}.`;
});

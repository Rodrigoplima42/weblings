confere("O alto tem o título e o menu, em um header", () => {
  if (!um("header h1")) return "O h1 não está dentro de um header.";
  if (!um("header nav")) return "O header não tem um nav.";
  if (todos("nav a").length !== 2) return `O nav devia ter os 2 links, e tem ${todos("nav a").length}.`;
});

confere("Há um main, e só um", () => {
  if (todos("main").length !== 1) return `Achei ${todos("main").length}.`;
  if (um("main header, main footer, header main")) return "O alto e o pé da página ficam fora dele.";
});

confere("Cada notícia é um article, dentro do main", () => {
  const titulos = todos("main article > h2").map(texto);
  if (titulos.join("|") !== "Feira muda de rua|Praça ganha horta") return `Achei ${titulos.length} de 2.`;
});

confere("O pé é um footer", () => {
  if (!texto(um("footer")).includes("vila@jornal.example")) return "O endereço de e-mail não está dentro de um footer.";
});

confere("Não sobrou nenhuma div", () => {
  if (um("div")) return `Ainda há ${todos("div").length}.`;
});

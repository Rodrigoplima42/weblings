const lidas = () => todos("#ofertas > li").map((li) => `${texto(li.querySelector("h3"))}: ${texto(li.querySelector("p"))}`);
const certas = ["Vaso de barro: Planta, com Bia", "Furadeira: Ferramenta, com Seu Raul", "Torto Arado: Livro, com Inês"];

confere("As três ofertas aparecem", () => {
  if (lidas().join("|") !== certas.join("|")) return `Li assim: ${lidas().join(" / ") || "nada"}.`;
});

confere("Desenhar de novo não repete", () => {
  if (typeof desenhar !== "function") return "Não achei a função desenhar.";
  desenhar();
  if (lidas().length !== 3) return `Ficaram ${lidas().length} cartões.`;
});

confere("O criarCartao devolve um li pronto", () => {
  if (typeof criarCartao !== "function") return "Não achei a função criarCartao.";
  const cartao = criarCartao({ id: "x", nome: "Rede", tipo: "Livro", dono: "Davi" });
  if (cartao?.localName !== "li") return `Ele devolve ${cartao?.localName ?? cartao}.`;
  if (texto(cartao.querySelector("h3")) !== "Rede" || !texto(cartao).includes("Livro, com Davi")) return `O texto dele é "${texto(cartao)}".`;
});

confere("Um nome com sinais aparece como foi escrito", () => {
  const cartao = criarCartao({ id: "x", nome: "<b>Rede</b>", tipo: "Livro", dono: "Davi" });
  if (!cartao) return "O criarCartao não devolve nada.";
  if (cartao.querySelector("b")) return "O <b> foi lido como HTML.";
});

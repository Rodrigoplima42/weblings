const link = (nome) => todos("a").find((a) => texto(a) === nome);

for (const [nome, certo] of [["Biblioteca", "https://biblioteca.example"], ["Escreva para nós", "mailto:oi@bairro.example"], ["Agenda", "agenda.html"]]) {
  confere(`"${nome}" leva ao lugar certo`, () => {
    if (!link(nome)) return "Não achei um link com esse texto.";
    const href = link(nome).getAttribute("href");
    if (href === null) return "Ele não tem o href, e por isso nem funciona como link.";
    if (href.trim().replace(/^\.\//, "").replace(/\/$/, "") !== certo) return `O href dele é "${href}".`;
  });
}

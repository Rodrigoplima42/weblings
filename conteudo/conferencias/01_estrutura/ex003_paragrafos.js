const paragrafos = () => todos("p").map(texto);

for (const frase of ["A água será desligada na terça, das 9h às 12h.", "A limpeza da caixa é feita uma vez por ano.", "Dúvidas? Fale com a portaria."]) {
  confere(`"${frase}" é um parágrafo`, () => {
    if (paragrafos().includes(frase)) return;
    return paragrafos().some((outro) => outro.includes(frase)) ? "Ele está no mesmo parágrafo que outro trecho." : "Este trecho não está em nenhum <p>.";
  });
}

confere("O endereço é um parágrafo só, em três linhas", () => {
  const endereco = todos("p").find((p) => p.textContent.includes("Edifício Ipê"));
  if (!endereco?.textContent.includes("Belo Horizonte")) return "As três partes deviam continuar no mesmo <p>.";
  const linhas = endereco.innerText.trim().split("\n").map((linha) => linha.trim());
  if (linhas.join("|") !== "Edifício Ipê|Rua do Sol, 45|Belo Horizonte") return `Na página, ele tem ${linhas.length} linha(s): ${linhas.join(" / ")}`;
});

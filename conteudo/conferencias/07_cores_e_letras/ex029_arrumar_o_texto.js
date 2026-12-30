confere("O texto tem no máximo 60ch de largura", () => {
  const medida = document.createElement("div");
  medida.style.cssText = "width: 60ch";
  um(".texto").append(medida);
  const certa = lugar(medida).width;
  medida.remove();
  const achada = lugar(um(".texto")).width;
  if (estilo(um(".texto")).maxWidth === "none") return `Não há um limite: ele tem ${Math.round(achada)}px.`;
  if (Math.abs(achada - certa) > 2) return `Ele tem ${Math.round(achada)}px, e 60ch são ${Math.round(certa)}px.`;
});

confere("Em uma tela estreita, o texto encolhe", async () => {
  await largura(320);
  const { width } = lugar(um(".texto"));
  await largura(900);
  if (width > 320) return `Em uma tela de 320px, ele tem ${Math.round(width)}px.`;
});

confere("O título está no centro", () => {
  if (estilo(um("h1")).textAlign !== "center") return `O alinhamento dele é ${estilo(um("h1")).textAlign}.`;
});

confere("O nome da autora aparece em maiúsculas, com 2px entre as letras", () => {
  const { textTransform, letterSpacing } = estilo(um(".autora"));
  if (um(".autora").textContent !== "por Lia Souza") return "O texto do HTML mudou.";
  if (textTransform !== "uppercase") return "Ele não está em maiúsculas.";
  if (letterSpacing !== "2px") return `O espaço entre as letras é ${letterSpacing}.`;
});

confere("O link tem um sublinhado pontilhado", () => {
  const { textDecorationLine, textDecorationStyle } = estilo(um("a"));
  if (textDecorationLine !== "underline") return "Ele está sem sublinhado.";
  if (textDecorationStyle !== "dotted") return `O sublinhado dele é ${textDecorationStyle}.`;
});

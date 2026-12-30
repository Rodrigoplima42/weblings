const meta = (nome) => um(`head meta[name="${nome}"]`)?.content ?? "";

confere("A página é em português do Brasil", () => {
  const { lang } = document.documentElement;
  if (lang.toLowerCase() !== "pt-br") return `O lang do html é "${lang}".`;
});

confere('A página se chama "Trilhas da Serra"', () => {
  if (document.title !== "Trilhas da Serra") return `Na aba, aparece "${document.title}".`;
});

confere("No celular, vale a largura de verdade da tela", () => {
  if (!meta("viewport")) return "Não achei o meta viewport no head.";
  if (!/width\s*=\s*device-width/.test(meta("viewport"))) return `O content dele é "${meta("viewport")}".`;
});

confere("Há uma descrição, de 50 a 160 letras", () => {
  const tamanho = meta("description").trim().length;
  if (!tamanho) return "Não achei o meta description, ou ele está vazio.";
  if (tamanho < 50 || tamanho > 160) return `Ela tem ${tamanho} letras.`;
});

confere('"Sunset Trail" está marcado como inglês', () => {
  const trecho = todos("p [lang]").find((alvo) => texto(alvo) === "Sunset Trail");
  if (!trecho) return "Não achei um elemento com lang só em volta desse nome.";
  if (!/^en\b/i.test(trecho.lang)) return `O lang dele é "${trecho.lang}".`;
});

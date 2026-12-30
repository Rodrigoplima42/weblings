const p = () => estilo(um("p"));

confere("A letra é Georgia, com serif de reserva", () => {
  const lista = p().fontFamily.split(",").map((nome) => nome.trim().replaceAll(/["']/g, "").toLowerCase());
  if (lista[0] !== "georgia") return `A primeira da lista é ${lista[0]}.`;
  if (lista.at(-1) !== "serif") return `A última da lista é ${lista.at(-1)}.`;
});

confere("A letra do parágrafo tem 18px", () => {
  if (p().fontSize !== "18px") return `Ela tem ${p().fontSize}.`;
});

confere("A linha tem 1.6 vez a altura da letra", () => {
  const vezes = parseFloat(p().lineHeight) / parseFloat(p().fontSize);
  if (Number.isNaN(vezes)) return "Ela está com a altura padrão do navegador.";
  if (Math.abs(vezes - 1.6) > 0.02) return `A linha tem ${p().lineHeight}, e a letra, ${p().fontSize}.`;
});

confere("O nome do livro está em itálico", () => {
  if (estilo(um(".livro")).fontStyle !== "italic") return "Ele está igual ao resto.";
});

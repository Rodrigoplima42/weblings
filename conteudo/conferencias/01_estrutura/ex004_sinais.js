confere("A primeira frase mostra a marca, com os sinais", () => {
  const certa = "Use a marca <strong> para o que é importante.";
  if (texto(um("#primeira")) !== certa) return `Na página, aparece: ${texto(um("#primeira"))}`;
});

confere("A segunda frase mostra o código e o sinal", () => {
  const certa = "O sinal &lt; vira < na página.";
  if (texto(um("#segunda")) !== certa) return `Na página, aparece: ${texto(um("#segunda"))}`;
});

confere('Só "importante" está em negrito', () => {
  const fortes = todos("strong").map(texto).filter(Boolean);
  if (fortes.join("|") !== "importante") return fortes.length ? `Está em negrito: ${fortes.join(" / ")}` : "Nada está em negrito.";
});

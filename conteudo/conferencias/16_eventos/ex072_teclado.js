const foto = () => texto(um("#foto"));
const apertar = (tecla) => teclar(document.body, tecla);

confere("A seta para a direita vai para a próxima, e dá a volta", async () => {
  const vistas = [];
  for (let i = 0; i < 4; i++) {
    await apertar("ArrowRight");
    vistas.push(foto());
  }
  if (vistas.join() !== "Dunas,Mangue,Vila,Farol") return `Apertei quatro vezes, e vi: ${vistas.map((nome) => nome || "nada").join(", ")}.`;
});

confere("A seta para a esquerda volta, e dá a volta", async () => {
  const vistas = [];
  for (let i = 0; i < 2; i++) {
    await apertar("ArrowLeft");
    vistas.push(foto());
  }
  if (vistas.join() !== "Vila,Mangue") return `Apertei duas vezes, e vi: ${vistas.map((nome) => nome || "nada").join(", ")}.`;
});

confere("Outras teclas não fazem nada", async () => {
  const antes = foto();
  for (const tecla of ["a", "Enter", "ArrowUp"]) await apertar(tecla);
  if (um("#galeria").hidden) return "A galeria sumiu.";
  if (foto() !== antes) return "A foto mudou.";
});

confere("O Tab continua funcionando", async () => {
  if ((await apertar("Tab")).defaultPrevented) return "O script impediu o Tab, e quem usa o teclado não consegue sair dali.";
});

confere("Esc esconde a galeria", async () => {
  await apertar("Escape");
  if (!um("#galeria").hidden && lugar(um("#galeria")).height > 0) return "Ela continua na tela.";
});

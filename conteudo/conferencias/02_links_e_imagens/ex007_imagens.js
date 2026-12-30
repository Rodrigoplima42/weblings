const [gato, risco] = [() => um('img[width="120"]') ?? todos("img")[0], () => todos("img").at(-1)];

confere("O gato aparece", () => {
  if (!gato()?.naturalWidth) return "O navegador não conseguiu abrir a imagem.";
});

confere("O gato tem uma descrição", () => {
  const alt = gato()?.getAttribute("alt");
  if (alt === null || alt === undefined) return "A primeira imagem não tem o alt.";
  if (!/^gat[oa]\s+\S/i.test(alt.trim())) return `O alt dela é "${alt}". Comece com "Gato" e diga como ele é.`;
});

confere("O risco tem a descrição vazia", () => {
  const alt = risco()?.getAttribute("alt");
  if (alt === null || alt === undefined) return 'Ele não tem o alt. Vazio é alt="".';
  if (alt !== "") return `O alt dele é "${alt}", e o leitor de tela leria isso em voz alta.`;
});

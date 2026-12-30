const todas = um("#todas");
const fotos = todos(".foto");
const estado = () => (todas.indeterminate ? "no meio-termo" : todas.checked ? "marcada" : "desmarcada");
const quantas = () => fotos.filter((foto) => foto.checked).length;

confere('Com uma foto marcada, "Todas" fica no meio-termo', async () => {
  await clicar(fotos[0]);
  if (estado() !== "no meio-termo") return `Ela ficou ${estado()}.`;
});

confere('Com as três, "Todas" fica marcada', async () => {
  await clicar(fotos[1]);
  await clicar(fotos[2]);
  if (estado() !== "marcada") return `Ela ficou ${estado()}.`;
});

confere('"Todas" desmarca as três', async () => {
  await clicar(todas);
  if (quantas() !== 0) return `Ainda há ${quantas()} marcadas.`;
  if (estado() !== "desmarcada") return `Ela ficou ${estado()}.`;
});

confere('"Todas" marca as três', async () => {
  await clicar(todas);
  if (quantas() !== 3) return `Só ${quantas()} ficaram marcadas.`;
});

confere('Ao desmarcar todas, uma a uma, "Todas" desmarca', async () => {
  for (const foto of fotos) if (foto.checked) await clicar(foto);
  if (estado() !== "desmarcada") return `Ela ficou ${estado()}.`;
});

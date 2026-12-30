const grande = () => parseFloat(estilo(um("p")).fontSize) > 20;

function certo(ligada) {
  if (grande() !== ligada) return `A letra está ${grande() ? "grande" : "normal"}.`;
  if (um("#letra").getAttribute("aria-pressed") !== String(ligada)) return `O aria-pressed do botão é "${um("#letra").getAttribute("aria-pressed")}".`;
}

confere("Na primeira visita, a letra é normal", () => certo(false));

confere("Um clique liga a letra grande", async () => {
  await clicar(um("#letra"));
  return certo(true);
});

reabrir();

confere("Ao abrir de novo, continua grande", () => certo(true));

confere("Outro clique desliga", async () => {
  await clicar(um("#letra"));
  return certo(false);
});

reabrir();

confere("Ao abrir de novo, continua normal", () => certo(false));

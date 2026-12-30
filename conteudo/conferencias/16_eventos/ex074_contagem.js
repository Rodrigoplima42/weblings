const numero = () => texto(um("#numero"));

async function contar() {
  const vistos = [];
  await clicar(um("#comecar"));
  for (let i = 0; i < 100 && vistos.at(-1) !== "Já!"; i++) {
    if (numero() !== vistos.at(-1)) vistos.push(numero());
    await esperar(15);
  }
  return vistos.join(", ");
}

confere("Ela conta 3, 2, 1, Já!", async () => {
  const vistos = await contar();
  if (vistos !== "3, 2, 1, Já!") return `Eu vi: ${vistos}.`;
});

confere("Depois do Já!, ela para", async () => {
  await esperar(500);
  if (numero() !== "Já!") return `Esperei mais um pouco, e apareceu ${numero()}.`;
});

confere("Enquanto conta, o botão fica desligado, e depois volta", async () => {
  if (um("#comecar").disabled) return "Ele continuou desligado depois do fim.";
  await clicar(um("#comecar"));
  if (!um("#comecar").disabled) return "Durante a contagem, ele ainda pode ser clicado.";
  await esperar(900);
  if (um("#comecar").disabled) return "Na segunda contagem, ele não voltou.";
  if (numero() !== "Já!") return `A segunda contagem terminou em ${numero()}.`;
});

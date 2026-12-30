const lista = () => todos("#lidos li").map(texto).join(" | ");

async function ler(titulo) {
  digitar(um("#titulo"), titulo);
  await enviar(um("#novo"));
}

confere("Na primeira visita, a lista está vazia", () => {
  if (lista()) return `Ela começa com: ${lista()}.`;
});

confere("Dois livros entram na lista", async () => {
  await ler("Iracema");
  await ler("Sol, chuva e casamento");
  if (lista() !== "Iracema | Sol, chuva e casamento") return `A lista ficou: ${lista() || "vazia"}.`;
});

reabrir();

confere("Ao abrir de novo, os dois continuam lá", () => {
  if (lista() !== "Iracema | Sol, chuva e casamento") return `A lista voltou assim: ${lista() || "vazia"}.`;
});

confere("Dá para continuar a lista", async () => {
  await ler("Quarup");
  if (lista() !== "Iracema | Sol, chuva e casamento | Quarup") return `A lista ficou: ${lista()}.`;
});

reabrir();

confere("E o terceiro também foi guardado", () => {
  if (lista() !== "Iracema | Sol, chuva e casamento | Quarup") return `A lista voltou assim: ${lista() || "vazia"}.`;
});

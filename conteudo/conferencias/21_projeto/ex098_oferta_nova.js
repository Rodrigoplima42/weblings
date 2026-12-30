const lidas = () => todos("#ofertas > li").map((li) => `${texto(li.querySelector("h3"))}: ${texto(li.querySelector("p"))}`);

async function oferecer(nome, tipo, dono) {
  digitar(um("#nome"), nome);
  um("#tipo").value = tipo;
  digitar(um("#dono"), dono);
  return enviar(um("#nova"));
}

confere("Pôr no mural não recarrega a página", async () => {
  const envio = await oferecer("  Rede de algodão ", "Ferramenta", " Davi ");
  if (!envio) return "O navegador não deixou enviar.";
  if (envio.trocariaDePagina) return "O navegador ia recarregar a página.";
});

confere("A oferta nova aparece antes das outras, sem os espaços", () => {
  if (lidas().length !== 4) return `Há ${lidas().length} ofertas, e deviam ser 4.`;
  const nome = todos("#ofertas h3")[0].textContent;
  if (nome !== "Rede de algodão") return `A primeira se chama "${nome}".`;
  if (lidas()[0] !== "Rede de algodão: Ferramenta, com Davi") return `A primeira é "${lidas()[0]}".`;
});

confere("O formulário fica vazio, com o cursor no primeiro campo", () => {
  if (um("#nome").value || um("#tipo").value || um("#dono").value) return "Um dos campos continuou preenchido.";
  if (document.activeElement !== um("#nome")) return "O cursor não voltou para o primeiro campo.";
});

confere("Um nome só com espaços não entra", async () => {
  await oferecer("   ", "Livro", "Davi");
  if (lidas().length !== 4) return `A lista foi para ${lidas().length} ofertas.`;
});

confere("Cada oferta tem um id só dela", async () => {
  await oferecer("Samambaia", "Planta", "Nina");
  const ids = ofertas.map(({ id }) => id);
  if (ids.some((id) => id === undefined)) return "Há uma oferta sem id.";
  if (new Set(ids).size !== ids.length) return "Há dois iguais.";
  if (lidas()[0] !== "Samambaia: Planta, com Nina") return `A primeira é "${lidas()[0]}".`;
});

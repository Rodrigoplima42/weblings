async function pedir(sabor, marcados) {
  um('[name="sabor"]').value = sabor;
  for (const caixa of todos('[type="checkbox"]')) caixa.checked = marcados.includes(caixa.name === "extra" ? caixa.value : caixa.name);
  await enviar(um("#pedido"));
  return texto(um("#resumo"));
}

for (const [nome, sabor, marcados, certo] of [
  ["Coco, queijo e mel, para entregar", "coco", ["queijo", "mel", "entregar"], "Tapioca de coco com queijo, mel. Entregar."],
  ["Carne, sem extras, no balcão", "carne", [], "Tapioca de carne com nada. Retirar no balcão."],
  ["Coco com um extra só, no balcão", "coco", ["canela"], "Tapioca de coco com canela. Retirar no balcão."],
]) {
  confere(nome, async () => {
    const achado = await pedir(sabor, marcados);
    if (achado !== certo) return achado ? `O resumo ficou: ${achado}` : "O resumo ficou vazio.";
  });
}

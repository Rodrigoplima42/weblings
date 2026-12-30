const celulas = () => todos("tr").map((linha) => [...linha.cells]);

confere("Toda linha tem três células", () => {
  const torta = celulas().find((linha) => linha.length !== 3);
  if (torta) return `A linha de "${texto(torta[0])}" tem ${torta.length}.`;
});

confere("O 206 tem um traço no sábado e 7h00 no domingo", () => {
  const [, sabado, domingo] = celulas().find(([linha]) => texto(linha) === "206") ?? [];
  if (texto(sabado) !== "-") return `No sábado dele está "${texto(sabado)}".`;
  if (texto(domingo) !== "7h00") return `No domingo dele está "${texto(domingo)}".`;
});

confere("As três células de cima são títulos de coluna", () => {
  for (const celula of celulas()[0]) {
    if (celula.localName !== "th") return `"${texto(celula)}" é um ${celula.localName}.`;
    if (celula.scope !== "col") return `"${texto(celula)}" não diz que é título de coluna: falta o scope.`;
  }
});

confere("O número de cada ônibus é o título da linha", () => {
  for (const [celula] of celulas().slice(1)) {
    if (celula.localName !== "th") return `"${texto(celula)}" é um ${celula.localName}.`;
    if (celula.scope !== "row") return `"${texto(celula)}" não diz que é título de linha: o scope dele é "${celula.scope}".`;
  }
});

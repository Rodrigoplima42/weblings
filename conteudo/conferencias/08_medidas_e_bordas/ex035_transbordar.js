const sai = (seletor) => um(seletor).scrollWidth > um(seletor).clientWidth;

confere("O endereço quebra e fica dentro da caixa", () => {
  if (sai(".endereco")) return `Ele passa ${um(".endereco").scrollWidth - um(".endereco").clientWidth}px da caixa.`;
  if (estilo(um(".endereco")).overflowX !== "visible") return "Ele foi cortado, e não dá para ler o resto.";
});

confere("O recado tem 80px de altura e uma barra para rolar", () => {
  const recado = um(".recado");
  if (estilo(recado).height !== "80px") return `A altura dele é ${estilo(recado).height}.`;
  const jeito = estilo(recado).overflowY;
  if (jeito !== "auto" && jeito !== "scroll") return jeito === "hidden" ? "O resto foi cortado, e não dá para ler." : "O texto continua saindo por baixo.";
});

confere("O título fica em uma linha, com reticências", () => {
  const { whiteSpace, overflowX, textOverflow, lineHeight } = estilo(um(".titulo"));
  if (!whiteSpace.startsWith("nowrap")) return "Ele quebra em mais de uma linha.";
  if (overflowX === "visible") return "O texto continua saindo pelo lado.";
  if (textOverflow !== "ellipsis") return "O texto é cortado sem os três pontos.";
});

confere("As caixas continuam com 200px", () => {
  if (todos(".caixa").some((caixa) => Math.round(lugar(caixa).width) !== 220)) // com os 16px de padding e os 4px de borda
    return "Uma delas mudou de largura.";
});

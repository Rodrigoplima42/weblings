const placar = () => `${texto(um("#vitorias"))} a ${texto(um("#derrotas"))}`;
const certo = (esperado) => () => {
  if (placar() !== esperado) return `O placar está em "${placar()}", e devia estar em ${esperado}.`;
};

confere("Na primeira visita, 0 a 0", certo("0 a 0"));

confere("Uma vitória faz 1 a 0", async () => {
  await clicar(um("#ganhei"));
  return certo("1 a 0")();
});

reabrir({ guardado: { placar: '{"vitorias":5,"derrotas":2}' } });
confere("Um placar bom continua: 5 a 2", certo("5 a 2"));

reabrir({ guardado: { placar: '{"vitorias":7}' } });
confere("Um placar antigo, só com as vitórias: 7 a 0", certo("7 a 0"));

reabrir({ guardado: { placar: '{"vitorias":3,' } });
confere("Um placar cortado no meio: 0 a 0", certo("0 a 0"));

confere("E dá para voltar a jogar", async () => {
  await clicar(um("#ganhei"));
  return certo("1 a 0")();
});

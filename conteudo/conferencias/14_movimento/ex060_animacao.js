const barco = um(".barco");
const animacao = () => barco.getAnimations().find((alvo) => alvo instanceof CSSAnimation);

confere("O barco está animado, sem parar", () => {
  if (!animacao()) return "Nenhuma animação está rodando nele.";
  const { duration, iterations } = animacao().effect.getTiming();
  if (iterations !== Infinity) return `Ela roda ${iterations} vez e para.`;
  if (duration !== 2000) return `Ela dura ${duration / 1000} segundos.`;
});

confere("No meio, ele está 12px acima, e no fim volta", () => {
  if (!animacao()) return "Nenhuma animação está rodando nele.";
  const alturaEm = (tempo) => {
    animacao().pause();
    animacao().currentTime = tempo;
    return lugar(barco).top;
  };
  const [comeco, meio, fim] = [0, 1000, 1999.9].map(alturaEm);
  animacao().play();
  if (Math.abs(comeco - meio - 12) > 0.5) return `No meio, ele está ${Math.round(comeco - meio)}px acima.`;
  if (Math.abs(comeco - fim) > 0.5) return "No fim, ele não volta ao lugar.";
});

confere("Para quem pede menos movimento, ele fica parado", async () => {
  const mexe = await comMenosMovimento(() => barco.getAnimations().length);
  if (mexe) return "Ele continua balançando.";
});

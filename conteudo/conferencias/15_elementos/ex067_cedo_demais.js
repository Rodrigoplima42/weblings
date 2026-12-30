confere("A saudação aparece", () => {
  if (texto(um("#saudacao")) !== "Boas-vindas à biblioteca!") return `O título diz "${texto(um("#saudacao"))}".`;
});

confere("O script continua no head", () => {
  if (!um("head script[src]")) return "Não achei o script no head.";
});

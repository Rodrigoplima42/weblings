const conferirCom = (escrito) => {
  digitar(um("#recado"), escrito);
  return estadoCerto(escrito);
};

function estadoCerto(escrito) {
  const resto = 40 - escrito.length;
  if (texto(um("#faltam")) !== String(resto)) return `Com ${escrito.length} letras, ele mostra "${texto(um("#faltam"))}", e devia mostrar ${resto}.`;
  if (um("#faltam").classList.contains("passou") !== resto < 0) return resto < 0 ? 'Ele está sem a class "passou".' : 'Ele ficou com a class "passou".';
  if (um("#mandar").disabled !== resto < 0) return resto < 0 ? "O botão ainda pode ser clicado." : "O botão continuou desligado.";
}

confere('A página começa em 37, por causa do "Oi!"', () => estadoCerto("Oi!"));

confere("O número muda a cada letra, antes de sair do campo", () => {
  um("#recado").value = "Oi, Ana";
  um("#recado").dispatchEvent(new Event("input", { bubbles: true }));
  if (texto(um("#faltam")) !== "33") return `Escrevi 7 letras, e ele mostra "${texto(um("#faltam"))}".`;
});

confere("Com 40 letras, chega a zero", () => conferirCom("a".repeat(40)));
confere("Com 43, passa do limite", () => conferirCom("a".repeat(43)));
confere("Ao apagar, tudo volta ao normal", () => conferirCom("a".repeat(10)));

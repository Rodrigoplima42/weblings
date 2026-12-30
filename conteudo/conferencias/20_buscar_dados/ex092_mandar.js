const mandados = () => pedidos().filter(({ nome }) => nome === "votos.json");

reabrir({ rede: { "votos.json": { demora: 80 } } });

confere("Dois envios seguidos mandam um voto só", async () => {
  await clicar(um("#votar button"));
  await clicar(um("#votar button"));
  await esperar(200);
  if (mandados().length !== 1) return `Foram ${mandados().length} pedidos.`;
});

confere("O pedido é um POST, com o nome em JSON", () => {
  const [{ metodo, corpo } = {}] = mandados();
  if (metodo !== "POST") return `O método é ${metodo}.`;
  if (typeof corpo !== "string") return corpo === undefined ? "Ele não leva nada no body." : "O body não é um texto.";
  try {
    if (JSON.parse(corpo).nome !== "Quati") return `O body é ${corpo}`;
  } catch {
    return `O body não é um JSON: ${corpo}`;
  }
});

confere("Ele avisa que leva um JSON", () => {
  const tipo = new Headers(mandados()[0]?.cabecalhos).get("content-type");
  if (!tipo?.includes("application/json")) return tipo ? `O Content-Type é "${tipo}".` : "Falta o Content-Type.";
});

confere("A página agradece, e dá para votar de novo", async () => {
  if (texto(um("#aviso")) !== "Obrigado! Você votou em Quati") return `Ela diz "${texto(um("#aviso"))}".`;
  if (um("#votar button").disabled) return "O botão continuou desligado.";
  digitar(um('[name="nome"]'), "Tatu");
  await clicar(um("#votar button"));
  await esperar(200);
  if (texto(um("#aviso")) !== "Obrigado! Você votou em Tatu") return `Votei no Tatu, e ela diz "${texto(um("#aviso"))}".`;
});

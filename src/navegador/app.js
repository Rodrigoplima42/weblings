// Pergunta ao terminal o que há de novo, mostra a página do aluno e, quando é a sua vez, a confere.
//
// Com ?escondido no endereço, é o navegador sem janela que o weblings abre: só confere.

import { abrirQuadro, avaliar, prepararPagina } from "/conferencia.js";

const ESCONDIDO = location.search === "?escondido";
const ESPERA_PARA_TENTAR = 1000; // milissegundos

const situacao = document.querySelector("#situacao");
const previa = document.querySelector("#previa");
let fechar;
let guardado = {}; // o localStorage da prévia, que continua quando ela é recarregada
let numero;

for (const [botao, classe] of [["#largura", "estreita"], ["#modo", "escura"]]) {
  document.querySelector(botao).addEventListener("click", ({ currentTarget }) => currentTarget.setAttribute("aria-pressed", previa.classList.toggle(classe)));
}

function dizer(texto, classe = "") {
  situacao.textContent = texto;
  situacao.className = classe;
}

function mostrar(pedido) {
  fechar?.();
  if (numero !== pedido.numero) guardado = {};
  numero = pedido.numero;
  fechar = abrirQuadro(previa, "A sua página", { ...prepararPagina(pedido.arquivos), guardado }, ({ tipo, ...dados }) => {
    if (tipo === "guardar") guardado = dados.guardado;
    if (tipo === "link") dizer(dados.texto);
    if (tipo !== "recarregar") return;
    mostrar(pedido);
    dizer("O formulário recarregou a página.");
  });
}

async function perguntar(depois) {
  const resposta = await fetch(`/api/pedido?depois=${depois}&papel=${ESCONDIDO ? "escondido" : "previa"}`);
  if (!resposta.ok) throw new Error(`O weblings respondeu com o erro ${resposta.status}.`);
  return resposta.json();
}

for (let versao = 0; ; ) {
  try {
    const pedido = await perguntar(versao);
    if (!pedido.versao) {
      if (situacao.dataset.perdido) versao = 0; // o terminal voltou
      delete situacao.dataset.perdido;
      continue;
    }
    delete situacao.dataset.perdido;
    versao = pedido.versao;
    document.title = `${pedido.numero}. ${pedido.titulo} · weblings`;
    if (!ESCONDIDO) {
      dizer(`Exercício ${pedido.numero}: ${pedido.titulo}`);
      mostrar(pedido);
    }
    if (!pedido.conferir) continue;
    const resultado = await avaliar(pedido.arquivos, pedido.conferencia);
    await fetch("/api/resultado", { method: "POST", body: JSON.stringify({ versao, resultado }) });
  } catch {
    // O terminal foi fechado, e pode voltar no mesmo endereço, contando do começo.
    dizer("O weblings não está aberto no terminal. Abra de novo com ./weblings, e a prévia volta sozinha.", "errado");
    situacao.dataset.perdido = "sim";
    versao = 0;
    await new Promise((pronto) => setTimeout(pronto, ESPERA_PARA_TENTAR));
  }
}

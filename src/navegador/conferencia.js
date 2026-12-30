// Abre a página do aluno em um quadro isolado e a confere: { passou, titulo, saida, erros, conferencias, avisos... }.

import { avisosDoCss, avisosDoHtml } from "/avisos.js";
import { vigiarLacos } from "/lacos.js";

const LIMITE = 5000; // milissegundos
const TAMANHO = { largura: 900, altura: 700 }; // da página conferida, sempre igual, seja qual for a tela do aluno

/** Um elemento da página. Os textos entram sempre como texto, nunca como HTML. */
function criar(nome, { aoLoad, ...atributos }) {
  const elemento = document.createElement(nome);
  for (const [chave, valor] of Object.entries(atributos)) elemento.setAttribute(chave, valor);
  if (aoLoad) elemento.addEventListener("load", aoLoad);
  return elemento;
}

function comVigia(codigo) {
  let pronto = "";
  let lido = 0;
  for (const { onde, texto } of vigiarLacos(codigo).toSorted((a, b) => a.onde - b.onde)) {
    pronto += codigo.slice(lido, onde) + texto;
    lido = onde;
  }
  return pronto + codigo.slice(lido);
}

const TIPOS = { css: "text/css", js: "text/javascript", svg: "image/svg+xml" };

function comoEndereco(nome, arquivos) {
  const final = nome.split(".").at(-1);
  let texto = arquivos[nome];
  if (final === "js") texto = comVigia(texto);
  if (final === "css") texto = texto.replaceAll(/url\(\s*(["']?)([^"')]+\.svg)\1\s*\)/g, (tudo, _, imagem) => (Object.hasOwn(arquivos, imagem) ? `url("${comoEndereco(imagem, arquivos)}")` : tudo));
  return `data:${TIPOS[final] ?? "text/plain"};charset=utf-8,${encodeURIComponent(texto).replaceAll("'", "%27")}`;
}

/** O que o quadro precisa para abrir a página do aluno. */
export function prepararPagina(arquivos) {
  const imagens = Object.fromEntries(Object.keys(arquivos).filter((nome) => nome.endsWith(".svg")).map((nome) => [nome, comoEndereco(nome, arquivos)]));
  return { html: montarPagina(arquivos), arquivos, imagens };
}

/** O index.html com os outros arquivos dentro, no lugar em que ele os pede. Sem o pedido, ficam de fora, como em um site. */
function montarPagina({ "index.html": html, ...outros }) {
  return html.replaceAll(/<(?:link|script|img|source)\b[^>]*>/gi, (marca) =>
    marca.replace(/(\s(?:href|src|srcset)\s*=\s*)(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i, (tudo, antes, a, b, c) => {
      const nome = (a ?? b ?? c).trim().replace(/^\.\//, "");
      if (!Object.hasOwn(outros, nome)) return tudo;
      // Sem o crossorigin, o Firefox esconde a mensagem e a linha dos erros do script.
      return `${nome.endsWith(".svg") ? "" : " crossorigin"}${antes}"${comoEndereco(nome, outros)}"`;
    }),
  );
}

/** Abre a página em um quadro isolado, que não enxerga nada de fora dele. */
export function abrirQuadro(pai, titulo, dados, aoContar) {
  const quadro = criar("iframe", {
    src: "/pagina.html",
    sandbox: "allow-scripts allow-forms",
    allow: "focus-without-user-activation *", // sem isto, o Chrome ignora o focus() do script do aluno
    title: titulo,
    aoLoad: () => quadro.contentWindow?.postMessage(dados, "*"),
  });
  const ouvir = ({ source, data }) => source === quadro.contentWindow && aoContar(data, quadro);
  addEventListener("message", ouvir);
  pai.append(quadro);
  return () => {
    removeEventListener("message", ouvir);
    quadro.remove();
  };
}

/** Confere a página em um quadro que ninguém vê, para a prévia continuar como o aluno a deixou. */
export async function avaliar(arquivos, conferencia) {
  const saida = [];
  const erros = [];
  const lugar = criar("div", { class: "quadro-da-conferencia", "aria-hidden": "true" });
  document.body.append(lugar);
  const pagina = { ...prepararPagina(arquivos), conferencia };
  let fechar;
  let relogio;
  const conferencias = await new Promise((pronto) => {
    relogio = setTimeout(pronto, LIMITE);
    abrir(pagina);

    function abrir(dados) {
      fechar?.();
      fechar = abrirQuadro(lugar, "Conferência", dados, ouvir);
      lugar.firstChild.tabIndex = -1; // com o inert, o focus() do script do aluno não funcionaria
      lugar.firstChild.style.cssText = `width: ${TAMANHO.largura}px; height: ${TAMANHO.altura}px`;
    }

    function ouvir(data, quadro) {
      if (data.tipo === "console") saida.push(data.texto);
      else if (data.tipo === "link") saida.push(`(${data.texto})`);
      else if (data.tipo === "largura") quadro.style.width = `${data.valor}px`;
      else if (data.tipo === "escuro") quadro.style.colorScheme = data.ligado ? "dark" : "light";
      else if (data.tipo === "reabrir") abrir({ ...pagina, ...data.dados });
      else if (data.tipo === "falta") anotar({ texto: `A página pede "${data.arquivo}", e esse arquivo não existe aqui. Há: ${Object.keys(arquivos).join(", ")}.` });
      else if (data.tipo === "erro") anotar(comTrecho(data, arquivos["script.js"]));
      else if (data.tipo === "fim") pronto(data.conferencias);
    }

    /** Uma página reaberta repete os erros da primeira vez. */
    function anotar(erro) {
      if (!erros.some(({ texto, linha }) => texto === erro.texto && linha === erro.linha)) erros.push(erro);
    }
  });
  clearTimeout(relogio);
  fechar();
  lugar.remove();

  const falhas = conferencias?.filter(({ falha }) => falha).length;
  const passou = falhas === 0 && erros.length === 0;
  const titulo = !conferencias ? "A página não terminou de abrir" : erros.length > 0 ? "A página deu erro" : `${falhas === 1 ? "Falta" : "Faltam"} ${falhas} de ${conferencias.length}`;
  return {
    passou,
    situacao: passou ? "PASSOU" : conferencias ? "FALHOU" : "NAO_TERMINA",
    titulo,
    saida: saida.join("\n"),
    erros,
    conferencias: conferencias ?? [],
    avisos: passou ? [] : avisosDe(arquivos),
    explicacao: explicar(erros),
  };
}

function comTrecho({ texto, noScript, linha, coluna }, codigo = "") {
  const mensagem = texto.replace(/^Uncaught /, "");
  const trecho = noScript && codigo.split("\n")[linha - 1];
  if (!trecho) return { texto: mensagem };
  // O que o vigia dos laços pôs na linha desloca a coluna, e aí é melhor não apontar nenhuma.
  const certa = comVigia(codigo).split("\n")[linha - 1] === trecho;
  return { texto: mensagem, arquivo: "script.js", linha, coluna: certa ? coluna : 0, trecho };
}

function avisosDe(arquivos) {
  const html = arquivos["index.html"];
  const comScript = "script.js" in arquivos;
  return [
    ...avisosDoHtml(html).map((aviso) => ({ arquivo: "index.html", ...aviso })),
    ...(arquivos["estilo.css"] ? avisosDoCss(arquivos["estilo.css"], !comScript && html).map((aviso) => ({ arquivo: "estilo.css", ...aviso })) : []),
  ];
}

function explicar(erros) {
  const texto = erros[0]?.texto ?? "";
  if (/of null|is null/.test(texto)) return "Algo que você tentou usar é null. Na página, quase sempre foi o querySelector: ele devolve null quando nenhum elemento combina com o seletor. Confira se o # ou o . está certo, se o nome é igual ao do HTML e se o script só roda depois que o elemento existe.";
  if (/is not defined/.test(texto)) return "Esse nome não existe no script. Pode ser um erro de digitação, ou uma variável criada dentro de outra função.";
  if (/is not a function/.test(texto)) return "Você chamou com ( ) algo que não é uma função. Confira o nome do método: o JavaScript diferencia maiúsculas de minúsculas, como em addEventListener.";
  if (/of undefined|is undefined/.test(texto)) return "Algo que você tentou usar é undefined: um nome que não existe no objeto, ou uma posição que a lista não tem. Mostre com console.log o que vem antes do ponto.";
  if (/constant variable|assignment to const/.test(texto)) return "Um nome criado com const não pode receber outro valor. Se ele precisa mudar, crie com let.";
  if (/JSON/.test(texto)) return "O texto que chegou ao JSON.parse, ou ao json() de uma resposta, não é um JSON. Mostre o texto com console.log antes de ler.";
  if (/Failed to fetch/.test(texto)) return "O pedido não chegou a ter resposta, como quando a internet cai. O fetch só dá erro nesse caso, e é preciso um try e catch em volta do await.";
  if (/^SyntaxError|Unexpected|missing|Invalid or unexpected/.test(texto)) return "O navegador não conseguiu ler o script, e por isso nenhuma linha dele rodou. Procure perto da linha apontada um parêntese, uma chave ou uma aspa que falta.";
  if (/laço não termina/.test(texto)) return "Um for ou while passou de um segundo rodando, e precisei pará-lo. Enquanto um laço roda, a página inteira fica travada.";
  return "";
}

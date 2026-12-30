// O HTML e o CSS não dão erro: o navegador ignora o que não entende. Aqui ficam os enganos que dá para reconhecer lendo o
// código. Um aviso não reprova ninguém: { linha, texto }.

const SEM_FECHAMENTO = new Set("area base br col embed hr img input link meta source track wbr".split(" "));
/** O navegador fecha estes sozinho, e a especificação deixa. */
const FECHAMENTO_OPCIONAL = new Set("html head body li p dt dd option optgroup thead tbody tfoot tr td th colgroup caption".split(" "));

const linhaDe = (texto, onde) => texto.slice(0, onde).split("\n").length;
const apagar = (trecho) => trecho.replaceAll(/[^\n]/g, " ");

export function avisosDoHtml(html) {
  const limpo = html.replaceAll(/<!--[\s\S]*?(?:-->|$)/g, apagar).replaceAll(/(<(script|style)\b[^>]*>)([\s\S]*?)(?=<\/\2)/gi, (_, marca, nome, dentro) => marca + apagar(dentro));
  const avisos = [];
  const abertas = [];
  for (const { 0: marca, 1: barra, 2: escrito, index } of limpo.matchAll(/<(\/?)([a-z][\w-]*)(?:"[^"]*"|'[^']*'|[^>"'])*>/gi)) {
    const nome = escrito.toLowerCase();
    const linha = linhaDe(limpo, index);
    if (!barra) {
      const fechadaNaBarra = marca.endsWith("/>") && abertas.some((aberta) => aberta.nome === "svg");
      if (!SEM_FECHAMENTO.has(nome) && !fechadaNaBarra) abertas.push({ nome, linha });
      continue;
    }
    const qual = abertas.findLastIndex((aberta) => aberta.nome === nome);
    if (qual < 0) avisos.push({ linha, texto: `</${nome}> fecha algo que não está aberto.` });
    else abertas.splice(qual).slice(1).forEach(naoFechada);
  }
  abertas.forEach(naoFechada);
  return avisos.sort((a, b) => a.linha - b.linha);

  function naoFechada({ nome, linha }) {
    const texto = `<${nome}> foi aberto, e não achei o </${nome}> dele.`;
    const repetido = avisos.some((aviso) => aviso.linha === linha && aviso.texto === texto);
    if (!FECHAMENTO_OPCIONAL.has(nome) && !repetido) avisos.push({ linha, texto });
  }
}

/** Com o HTML, avisa também dos seletores que não acham nada. */
export function avisosDoCss(css, html) {
  // O que está em comentário some, e o que está em texto não pode ter uma chave ou um ponto e vírgula que valha.
  const semComentarios = css.replaceAll(/\/\*[\s\S]*?(?:\*\/|$)/g, apagar);
  const estrutura = semComentarios.replaceAll(/url\([^)]*\)|"[^"\n]*"|'[^'\n]*'/g, (trecho) => "x".repeat(trecho.length));
  const pagina = html && new DOMParser().parseFromString(html, "text/html");
  const avisos = [];
  const blocos = [];
  let inicio = 0;
  const avisar = (onde, texto) => avisos.push({ linha: linhaDe(css, onde), texto });

  for (const { 0: sinal, index } of estrutura.matchAll(/[{};]/g)) {
    const trecho = semComentarios.slice(inicio, index);
    const onde = inicio + trecho.search(/\S|$/);
    const escrito = trecho.trim();
    if (sinal === "{") {
      if (pagina && blocos.every(({ nome }) => /^@(media|supports|layer|container)/.test(nome))) conferirSeletor(escrito, onde);
      blocos.push({ nome: escrito, onde });
    } else {
      if (escrito && !escrito.startsWith("@") && blocos.length > 0 && !/^@(font-face|property|page|counter-style)/.test(blocos.at(-1).nome)) conferirRegra(escrito, onde);
      if (sinal === "}" && !blocos.pop()) avisar(index, "Esta } fecha um bloco que não está aberto.");
    }
    inicio = index + 1;
  }
  for (const { nome, onde } of blocos) avisar(onde, `Falta a } que fecha o bloco de ${nome}.`);
  return avisos.sort((a, b) => a.linha - b.linha);

  function conferirSeletor(seletor, onde) {
    if (!seletor || seletor.startsWith("@")) return;
    const fixo = seletor.replaceAll(/::?(?:before|after|hover|focus(?:-visible|-within)?|active|visited|checked|disabled|invalid|valid|placeholder|marker|selection)\b/g, "");
    if (fixo.split(",").some((parte) => !parte.trim() || /[>+~]\s*$/.test(parte))) return;
    try {
      if (!pagina.querySelector(fixo)) avisar(onde, `O seletor ${seletor} não acha nenhum elemento da página.`);
    } catch {
      avisar(onde, `O navegador não entende o seletor ${seletor}, e ignora o bloco inteiro.`);
    }
  }

  function conferirRegra(regra, onde) {
    const [, nome, valor] = /^([^:]*):([\s\S]*)$/.exec(regra) ?? [];
    if (nome === undefined) return avisar(onde, `Faltam os dois-pontos em "${regra}".`);
    const propriedade = nome.trim();
    if (propriedade.startsWith("--") || valor.includes("var(")) return;
    if (/\n\s*[\w-]+\s*:/.test(valor)) return avisar(onde, "Falta o ponto e vírgula no fim desta linha, e o navegador ignora ela e a de baixo.");
    if (!CSS.supports(propriedade, "inherit")) return avisar(onde, `Não existe a propriedade ${propriedade}, e o navegador ignora a linha.`);
    const limpo = valor.replace(/!\s*important\s*$/, "").trim();
    if (!CSS.supports(propriedade, limpo)) avisar(onde, `A propriedade ${propriedade} não aceita o valor "${limpo}", e o navegador ignora a linha.`);
  }
}

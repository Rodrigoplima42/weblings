<p align="center">
  <img src="logo.svg" alt="weblings" width="520">
</p>

Exercícios curtos para aprender HTML, CSS e o JavaScript de uma página. Você conserta o
arquivo no seu editor, salva e vê a página mudar ao lado. O terminal diz o que está certo e
o que ainda não está:

```
✗ Faltam 2 de 3

  ✗ Há um título principal, e só um
      Achei 2 elementos h1. Um <h1> sem barra sempre abre um título novo.
  ✓ O título é só "Padaria da Ana"
  ✗ Os dois parágrafos estão fora do título
      2 parágrafo(s) ficaram dentro do h1, e pegaram a letra dele.

O navegador não reclama destes, mas eu estranhei:
  exercicios/01_estrutura/ex001_titulo/index.html:9
      <h1> foi aberto, e não achei o </h1> dele.
```

São 100 exercícios, do primeiro título a uma página inteira, construída nos oito últimos.

> [!IMPORTANT]
> - **Tudo aqui foi gerado por IA:** o código, os exercícios, as soluções, as
>   dicas, a teoria, a logo e este texto, com o Claude Code, da Anthropic. Pode
>   haver erros.
> - **Só funciona em Linux.**
> - **Inspirado no [rustlings](https://github.com/rust-lang/rustlings)**, os
>   exercícios de Rust que deram origem à ideia. Este projeto não é oficial nem
>   tem ligação com ele.

Precisa do Python 3.12 ou mais novo e de um navegador: o Chrome, o Chromium ou o Firefox.

**Para ler ou imprimir:** a teoria deste curso também está em uma [apostila em PDF](https://github.com/Rodrigoplima42/buglings-curse/blob/main/pdf/apostila-web.pdf), com desenhos. A numeração é a mesma dos exercícios.

## Como usar

```sh
./weblings
```

1. Abra esta pasta no VS Code, ou em outro editor, e rode `./weblings` no terminal integrado.
2. Aperte `a` para abrir a prévia no navegador. No VS Code, ela também abre ao lado do código:
   na paleta de comandos, escolha `Simple Browser: Show` e cole o endereço que aparece no terminal.
3. Edite os arquivos do exercício, que ficam em `exercicios/`. A cada vez que você salva, a
   prévia muda e a página é conferida de novo.

| Tecla | O que faz |
|-------|-----------|
| `d` | **Dica.** Explica o erro do script, se houver, e mostra uma dica. Aperte de novo para a próxima, cada vez mais direta |
| `e` | **Teoria.** Explica o que está por trás do exercício, com outros exemplos e os enganos mais comuns. Aperte de novo para voltar |
| `a` | Abre a prévia no navegador |
| `n` | Vai para o próximo, depois que o exercício passa |
| `p` | Pula o exercício e deixa para depois |
| `l` | Mostra o progresso e permite ir para qualquer exercício |
| `r` | Recomeça o exercício do zero (pede confirmação) |
| `t` | Reseta tudo: devolve todos os exercícios ao original e zera o progresso (pede para digitar `sim`) |
| `s` | Sai. O progresso fica salvo |

Também há comandos avulsos, como `./weblings rodar 3`, `./weblings dica 3` e
`./weblings teoria 3`. Veja todos com `./weblings ajuda`.

## Temas

| Exercícios | Tema |
|-----------|------|
| 1 a 4 | HTML: títulos, parágrafos e sinais |
| 5 a 7 | Links e imagens |
| 8 a 10 | Listas e tabelas |
| 11 a 16 | Formulários |
| 17 a 20 | Marcas com sentido e acessibilidade |
| 21 a 26 | CSS: seletores e qual regra ganha |
| 27 a 30 | Cores e letras |
| 31 a 36 | Medidas, margens e bordas |
| 37 a 40 | Posição |
| 41 a 46 | Flex |
| 47 a 51 | Grid |
| 52 a 55 | Telas de celular |
| 56 a 58 | Variáveis, modo escuro e contas |
| 59 a 60 | Transições e animações |
| 61 a 67 | JavaScript na página: achar, mudar e criar elementos |
| 68 a 74 | Eventos: mouse, teclado e tempo |
| 75 a 79 | Formulários no script |
| 80 a 83 | Listas desenhadas a partir dos dados |
| 84 a 87 | Guardar no navegador |
| 88 a 92 | Buscar e mandar dados |
| 93 a 100 | Projeto: um mural de trocas, do HTML vazio à página pronta |

O JavaScript daqui é o que mexe na página. Para a linguagem em si, há o jslings.

## Como a conferência funciona

O HTML e o CSS quase nunca dão erro, só ficam errados. Por isso, o weblings não compara o seu
código com uma resposta: ele abre a página em um navegador sem janela, clica, digita, muda a
largura da tela e mede o resultado. Qualquer solução que deixe a página certa passa.

Tudo acontece no seu computador, em `127.0.0.1`. A página do exercício roda isolada e não
busca nada da internet: o `fetch` responde com os arquivos do próprio exercício, e o
`localStorage` é uma imitação, que some ao trocar de exercício. Se não houver um navegador
conhecido, quem confere é a aba da prévia, que precisa ficar à vista.

## Como mexer no conteúdo

- `conteudo/originais`: o título, o enunciado e os arquivos, cada um depois de uma linha
  `=== nome ===`. São copiados para `exercicios/`, e só o que ainda não existe lá é copiado.
- `conteudo/solucoes`: uma solução para cada exercício, no mesmo formato.
- `conteudo/dicas`: as dicas, da mais leve à mais direta, separadas por `~`.
- `conteudo/teoria`: a teoria de cada exercício. A primeira linha é o título, e as
  linhas recuadas são exemplos.
- `conteudo/conferencias`: o que cada página pronta precisa fazer. Cada `confere(nome, tarefa)`
  devolve um texto se algo está errado, e nada se está certo.
- `src/navegador.py`: o servidor local e o navegador sem janela.
- `src/navegador/pagina.html`: onde a página do aluno roda, com as ajudas das conferências, como
  `clicar`, `digitar` e `largura`.
- `src/navegador/avisos.js`: o que o navegador ignora sem avisar.

Depois de mudar algo, rode `./weblings validar`: ele confere se todo original falha, se toda
solução passa e se não falta nada. Com números, como em `./weblings validar 3 4`, confere só esses.
Para conferir no Firefox, use `WEBLINGS_NAVEGADOR=firefox ./weblings validar`.

## Licença

[MIT](LICENSE). Você pode usar, modificar e distribuir à vontade, mantendo o aviso
da licença. O projeto é entregue como está, sem nenhuma garantia, e o autor não
se responsabiliza por problemas causados pelo uso.

O `src/navegador/lacos.js` leva dentro o [acorn](https://github.com/acornjs/acorn), que também é
MIT: veja o [LICENCA-acorn.txt](src/navegador/LICENCA-acorn.txt).

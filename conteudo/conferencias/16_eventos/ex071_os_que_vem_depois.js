const tarefa = (posicao) => todos("#tarefas li")[posicao];
const riscadas = () => todos("#tarefas li.feita").length;

confere("Um clique risca, e outro tira o risco", async () => {
  await clicar(tarefa(1));
  if (!tarefa(1).classList.contains("feita")) return "Cliquei, e ela não foi riscada.";
  await clicar(tarefa(1));
  if (tarefa(1).classList.contains("feita")) return "Cliquei de novo, e ela continuou riscada.";
});

confere("O negrito risca a tarefa inteira", async () => {
  await clicar(tarefa(0).querySelector("b"));
  if (!tarefa(0).classList.contains("feita")) return "Cliquei no negrito, e a tarefa não foi riscada.";
  if (todos("b.feita").length) return "Só o negrito foi riscado.";
  await clicar(tarefa(0));
});

confere("Uma tarefa nova também pode ser riscada", async () => {
  await clicar(um("#nova"));
  if (todos("#tarefas li").length !== 3) return "A tarefa nova não apareceu.";
  await clicar(tarefa(2));
  if (!tarefa(2).classList.contains("feita")) return "Cliquei nela, e nada aconteceu.";
  if (riscadas() !== 1) return `Ficaram ${riscadas()} riscadas.`;
});

confere("Um clique no vazio da lista não faz nada", async () => {
  const antes = riscadas();
  await clicar(um("#tarefas"));
  if (riscadas() !== antes || um("#tarefas").classList.contains("feita")) return "Algo foi riscado.";
});

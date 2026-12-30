const lista = () => todos("#produtos li").map((li) => texto(li).split(":")[0]).join(", ");
const ordens = { chegada: "Uva, Banana, Água, Jaca", preco: "Banana, Uva, Água, Jaca", nome: "Água, Banana, Jaca, Uva" };
const nomes = { chegada: "Chegada", preco: "Preço", nome: "Nome" };

confere(`A página abre na ordem de chegada`, () => {
  if (lista() !== ordens.chegada) return `Ela abre assim: ${lista()}.`;
});

for (const ordem of ["preco", "chegada", "nome", "chegada"]) {
  confere(`"${nomes[ordem]}"${ordem === "chegada" ? " volta à ordem original" : ""}: ${ordens[ordem]}`, async () => {
    await clicar(um(`[data-ordem="${ordem}"]`));
    if (lista() !== ordens[ordem]) return `Ficou assim: ${lista()}.`;
  });
}

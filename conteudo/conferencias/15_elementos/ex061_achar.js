confere('O prato do dia é "Baião de dois"', () => {
  if (texto(um("#prato")) !== "Baião de dois") return `Na página, está "${texto(um("#prato"))}".`;
});

confere('O preço é "R$ 28"', () => {
  if (texto(um(".preco")) !== "R$ 28") return `Na página, está "${texto(um(".preco"))}".`;
});

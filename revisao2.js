let produtos = ["Arroz", "Ovo", "Amendoim", "Macarrão", "Cana-de-Áçucar"];

console.log("Todos os produtos:");
produtos.forEach(produto => {
    console.log(produto);
});

let produtosA = produtos.filter(produto => produto.includes("A"));

console.log("Produtos que contêm a letra 'A':");
produtosA.forEach(produto => {
    console.log(produto);
});
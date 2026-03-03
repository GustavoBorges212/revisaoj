let usuario = {
    nome: "Yuri",
    idade: 20,
    email: "yuri@gmail.com",
    ativo: true
};

// Exibindo nome e email no console
console.log("Nome:", usuario.nome);
console.log("Email:", usuario.email);

// Verificando se é maior de idade
if (usuario.idade >= 18) {
    console.log("Usuário é maior de idade.");
} else {
    console.log("Usuário é menor de idade.");
}
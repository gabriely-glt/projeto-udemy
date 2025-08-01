function criarProduto(nome, preco) {
    return {
        nome,
        preco,
        desconto: 0.1
    }
}

console.log(criarProduto('Camisa Polo Nike', 199.99))
console.log(criarProduto('iphone', 4999.99))
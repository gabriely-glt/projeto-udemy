//tirar elementos de estrutura

const pessoa = {
    nome: 'Ana',
    idade: '6',
    endereco: {
        logradouro: 'RUA DOS CHATOS',
        numero: 522
    }
}

const  {nome, idade} = pessoa
console.log(pessoa)

const {nome:n, idade:i} = pessoa //dentro de chaves o destructing retira os elementos citados
console.log(n, i)

const {sobrenome, chata = true} = pessoa
console.log(sobrenome, chata)

//acessar endereco

const { endereco: { logradouro, numero, cep } } = pessoa
console.log(logradouro, numero, cep)

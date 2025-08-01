const nome = 'Rebeca'
const concatenacao = 'Olá ' + nome + '!'
const template = `
    Olá
    ${nome}!` //chama o nome citado; ${exemplo}!´
console.log(concatenacao, template)
// expressoes...

console.log(`1 + 1 = ${1 + 1}`) // a soma só foi realizada dentro ${exemplo}!´

const up = texto => texto.toUpperCase()
console.log(`Ei... ${up('cuidado')}!`)
//percorrre os atributos da estrutra
const notas = [4.4, 6.2, 7.8, 9.5, 8.9]
for (let i in notas) {
    console.log(i, notas[i])
}

const pessoa = {
    nome:'Carol',
    sobrenome: 'Catapimbas',
    idade: 27,
    peso: 69
}

for( let atributo in pessoa) {
    console.log(`${atributo} = ${pessoa[atributo]}`)
}


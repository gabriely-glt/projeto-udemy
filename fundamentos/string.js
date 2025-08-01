const escola = "Cod3r"

console.log(escola.charAt(4)) //escohe caractere definido nos parenteses
console.log(escola.charAt(5))                                       |
console.log(escola.charCodeAt(3))//retorna o codigo unicode do caractere
console.log(escola.indexOf('3')) // comeca apartir do caractere selecionado

console.log(escola.substring(1))// mostra os caracteres definidos
console.log(escola.substring(0, 3))

console.log('escola'.concat(escola).concat("!"))//concat junta stirng a palavras
console.log('escola ' + escola + "!")
console.log(escola.replace(3, 'e')) //replace, ao tirar um caractere da palavra, adicona outro

console.log('Ana,Maria,Pedro'.split(','))//split, permite que você divida uma string em várias partes, criando um array de substrings.
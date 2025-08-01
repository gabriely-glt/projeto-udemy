const peso1 = 1.0
const peso2 = Number (`2.0`)

console.log(peso1 , peso2)

const avali1 = 8.1254
const avali2 = 6.4732

const total = avali1 * peso1 + avali2 * peso2 
const media = total /(peso1 + peso2)

console.log(media.toFixed(1)) //controlar casas decimais = toFixed
console.log(media.toString(2))// em binario =toString
console.log(typeof media)//number
console.log(typeof Number) //funcao

//alguns cuidados com number

console.log(7 / 0) // infinito
console.log("146" / 7) //stirng + numero
console.log("palavra" * 5)//nao é um numero (NaN)
console.log(0.1 + 0.5)
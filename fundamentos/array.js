//lista e ordena valores 

const valores = [7.7, 8.9, 6.3, 9.2]
console.log(valores[0], valores[3])
console.log(valores[4])

valores[4] = 10
console.log(valores)
console.log(valores.length) // diz o total de elements

valores.push({id: 3}, false, null, 'teste') //adciona elementos
console.log(valores)
console.log(valores.pop())//remove a 1a letra
delete valores[0] //deleta o elemento 
console.log(valores)

console.log(typeof valores)
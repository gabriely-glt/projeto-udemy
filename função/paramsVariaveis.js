function soma () {
    let soma = 0
    for (i in arguments)
 {
    soma += arguments[i]
 }
 return soma
}

console.log(soma())
console.log(1)
console.log(1.1, 2.2, 4.4)
console.log('mto loko', 2,4)
console.log('mto loko', 'dms', 'sim')
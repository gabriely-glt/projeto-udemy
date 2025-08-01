function rand({ min = 0, max = 1000 }) {
    const valor =Math.random() * (max - min) + min
    return Math.floor(valor)
}
console.log(rand({max:50, min: 40})) 
/*ou const obj = {max:50, min:23}
           console.log(rand(obj))  === usar obj para chamar a funcao*/
           console.log(rand({ min: 955 }))
console.log(rand({}))
//console.log(rand())undefined ou NaN
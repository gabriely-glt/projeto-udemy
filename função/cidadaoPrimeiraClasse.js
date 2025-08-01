//chamada tambem de citzens. Trata a funcao como dados

//criar de forma literal.
function fun1() { }

//podemos criar dnetro de uma variavel.
const fun2 = function() { }

//podemos armazenar dentro de um array tambem
const array = [function(a, b) { return a  +b}, fun1, fun2]
console.log(array[0] (89229074, 859479))

//armazenar dentro de um obj
const obj = {}
obj.falar = function () { return 'OMGGG'}
console.log(obj.falar())

//Passar uma funcao como parametro
function run(fun) {
    fun()
}

    
  run (function() {console.log('Executando....')})

    //Uma funcao conte r outra funcao
    function soma (a, b) {
        return function (c) {
            console.log(a + b + c)
        }
    }

    soma (2, 3, )(10)
    const cincoMais = soma (2, 3)
    cincoMais(243)
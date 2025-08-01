//estrutura mais enxulta e atualizada

let dobro = function(a) {
    return 2 * a
}

dobro = (a) => {
    return 2 * a
}

dobro = a => 2 * a  //return esta implicito
console.log(dobro(Math.PI))

let ola = function() {
    return 'ola'
}

ola = () => 'ola' //nao possui parametro
ola = _ => 'ola' //possui parametros
console.log(ola())
const valor = 'global'

function myFunction() {
    console.log(valor)
}

function exec() {
    const valor = 'local'
    myFunction()
}

exec()

//a funcçao carrega consigo, o local onde ela foi definida(ira procurar no lugar que ele foi definida, no escopo)
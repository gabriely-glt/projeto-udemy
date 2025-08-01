// closure é o escopo criado quando a funçao é declarada
//esse escopo permite a funçao acessar e manipular varia´veis externas a funcao

const x = 'global'

function fora() {
    const x = 'local'
    function dentro() {
        return x
    }
}
return dentro 

const minhaFuncao = fora()
console.log(minhaFuncao)
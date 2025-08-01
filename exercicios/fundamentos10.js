/* Crie uma função que verifica se um número inteiro passado como parêmetro é divisível por 3 e retorne true
ou false. */

function verificacao(inteiro) {
      let divisao = inteiro / 3
    if (divisao % 3 === 0 ) {
        console.log(`${divisao} verdadeiro`)
    } else {
        console.log(`${divisao} falso`)
    }
}

verificacao(9)
verificacao(5)
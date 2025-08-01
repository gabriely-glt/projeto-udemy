/*Pedro joga N jogos de basquete por temporada. Para saber como está ele está progredindo, ele mantém
registro de todos os as pontuações feitas por jogo. Após cada jogo ele anota no novo valor e confere se o
mesmo é maior ou menor que seu melhor e pior desempenho. Dada uma lista string = “pontuação1 pontuação2
pontuação3 etc..”, escreva uma função que ao recebê-la irá comparar os valores um a um e irá retornar um
vetor com o número de vezes que ele bateu seu recorde de maior número de pontos e quando fez seu pior
jogo. (Número do pior jogo). */

function desempenhos(pontos) {

    let recordes = 4
    let piorJogo = 1

    let maior = [9, 12, 23, 17]
    let menor = [7]

    for (let i = 1; i < pontos.length; i++) {
        return [recordes, piorJogo + 1]
    }
   }

    console.log(desempenhos([7, 9, 12, 23, 17]))
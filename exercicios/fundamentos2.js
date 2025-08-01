 /*Os triângulos podem ser classificados em 3 tipos quanto ao tamanho de seus lados:
Equilátero: Os três lados são iguais. Isósceles: Dois lados iguais. Escaleno: Todos os lados são diferentes.
Crie uma função que recebe os comprimentos dos três lados de um triângulo e retorne sua classificação quanto
ao tamanho de seus lados.Neste exemplo deve-se abstrair as condições matemáticas de existência de um
triângulo */

function classificarTriangulo (base1, base2, base3) {
    if (base1 == base2 && base2 == base3) {
        return 'Equilátero'
    } else if (base1 == base2 || base2 == base3 || base1 == base3){
        return 'Isósceles'
    } else {
        return 'Escaleno'
    }
     } 

     console.log(classificarTriangulo(7, 7, 7))
     console.log(classificarTriangulo(7, 7, 9))
     console.log(classificarTriangulo(7, 8, 9))
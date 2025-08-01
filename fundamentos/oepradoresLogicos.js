function compras(job1, job2) {
    const comprarSorvete = job1 || job2 //operador tipo 'ou'
    const comprarTV50 = job1 && job2 //operador tipo 'e'
    const comprarTv32 = job1 != job2 //ou exclusivo
    const manterSaudavel = !comprarSorvete // operador unario(apeans 1 operador)
    return { comprarSorvete, comprarTV50, comprarTv32, manterSaudavel }
}

console.log(compras(true, true))
console.log(compras(true, false))
console.log(compras(false, true))
console.log(compras(false, false))

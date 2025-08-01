function Pessoa (nome) {
    this.nome = nome

    this.falar = function() {
        console.log(`Me chamo... ${this.nome}`)
    }
}

const p1 = new Pessoa('Garibaldo')
p1.falar ()
console.log(p1.nome)
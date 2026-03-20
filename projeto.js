// Classe base
class Pessoa {
    constructor(nome) {
        this.nome = nome
    }

    mostrar() {
        console.log(`${this.nome} - ${this.cargo} - Permissão: ${this.permissao}`)
    }
}

// Classes específicas
class Aluno extends Pessoa {
    constructor(nome) {
        super(nome)
        this.cargo = "Aluno (nível 0)"
        this.permissao = "Acesso básico"
    }
}

class Administrativo extends Pessoa {
    constructor(nome) {
        super(nome)
        this.cargo = "Administrativo (nível 1)"
        this.permissao = "Acesso intermediário"
    }
}

class Professor extends Pessoa {
    constructor(nome) {
        super(nome)
        this.cargo = "Professor (nível 2)"
        this.permissao = "Acesso avançado"
    }
}

class Visitante extends Pessoa {
    constructor(nome) {
        super(nome)
        this.cargo = "Visitante (nível 3)"
        this.permissao = "Acesso restrito"
    }
}

// Factory
class FabricaPessoa {
    criarPessoa(nome, tipo) {
        if (tipo === "aluno") return new Aluno(nome)
        if (tipo === "administrativo") return new Administrativo(nome)
        if (tipo === "professor") return new Professor(nome)
        if (tipo === "visitante") return new Visitante(nome)

        throw new Error("Tipo inválido")
    }
}

// Uso
const fabrica = new FabricaPessoa()

const pessoas = [
    fabrica.criarPessoa("Íris", "aluno"),
    fabrica.criarPessoa("João", "professor"),
    fabrica.criarPessoa("Maria", "administrativo"),
    fabrica.criarPessoa("Carlos", "visitante")
]

// Exibir
pessoas.forEach(p => p.mostrar())
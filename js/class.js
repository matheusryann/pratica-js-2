// Encapsulamento com campos privados

export class Categoria {
    #nome;
    #valor
    construtor(nome) {
        this.#nome = nome;
        this.#valor = 0;
    }

// Uso dos getters
    get nome() {
        return this.#nome
    }

    get valor() {
        return this.#valor;
    }

    // Maniulação dos estados
    adicionarValor(valor) {
        this.#valor += parseFloat(valor);
    }
}



export class ListaGastosPorCategoria {
    #categorias;
    // Rest Operator
    constructor(...categorias) {
        this.#categorias = categorias;
    }

    get categorias() {
        return this.#categorias;
    }

    obterCategoriaPorNome(nome) {
        return this.#categorias.find((categoria) => categoria.nome  == nome);
    }
    obterTotal() {
        return this.#categorias.reduce((total, categoria) => total + categoria.valor, 0);
    }
}
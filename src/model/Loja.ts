export abstract class Produto {
    // Atributos
    private _id: number;
    private _nome: string;
    private _tipo: number; // 1 - Livro, 2 - Jogo
    private _preco: number;
    private _estoque: number; // Adicionado

    // Construtor
    constructor(
        id: number,
        nome: string,
        tipo: number,
        preco: number,
        estoque: number // Adicionado
    ) {
        this._id = id;
        this._nome = nome;
        this._tipo = tipo;
        this._preco = preco;
        this._estoque = estoque;
    }

    //GET/SET
    public get id(): number {
        return this._id;
    }

    public get nome(): string {
        return this._nome;
    }

    public get tipo(): number {
        return this._tipo;
    }

    public get preco(): number {
        return this._preco;
    }
    public get estoque(): number {
        return this._estoque;
    }

    public set id(id: number) {
        this._id = id
    }

    public set nome(nome: string) {
        this._nome = nome
    }

    public set tipo(tipo: number) {
        this._tipo = tipo
    }

    public set preco(preco: number) {
        this._preco = preco
    }

    public set estoque(estoque: number) {
        this._estoque = estoque
    }
    
    //Metodos auxiliares 
    public atualizarPreco(novoPreco: number): void {
        if (novoPreco > 0) {
            this.preco = novoPreco;
            console.log(`\nPreço do produto '${this.nome}' atualizado para R$ ${novoPreco.toFixed(2)}`);
        } else {
            console.log("\nO preço deve ser um valor positivo.");
        }
    }
    public adicionarEstoque(quantidade: number): void {
        if (quantidade > 0) {
            this.estoque += quantidade;
            console.log(`\n${quantidade} unidades adicionadas ao estoque de '${this.nome}'.`);
            console.log(`Novo estoque: ${this.estoque}`);
        } else {
            console.log("\nA quantidade deve ser positiva.");
        }
    }

    public removerEstoque(quantidade: number): boolean {
        if (quantidade <= 0) {
            console.log("\nA quantidade deve ser positiva.");
            return false;
        }

        if (this.estoque >= quantidade) {
            this.estoque -= quantidade;
            console.log(`\n${quantidade} unidades de '${this.nome}' removidas do estoque.`);
            console.log(`Estoque restante: ${this.estoque}`);
            return true;
        } else {
            console.log(`\nEstoque insuficiente de '${this.nome}'.`);
            console.log(`Estoque atual: ${this.estoque} | Tentativa de remoção: ${quantidade}`);
            return false;
        }
    }

    public abstract aplicarDesconto(percentual: number): void;
    public abstract calcularImposto(): number;


    public visualizar(): void {
        let tipoProduto = "";
        switch (this._tipo) {
            case 1:
                tipoProduto = "Livro";
                break;
            case 2:
                tipoProduto = "Jogo";
                break;
        }

        console.log("\n**************************************************");
        console.log("               Dados do Produto");
        console.log("**************************************************");
        console.log(`ID: ${this._id}`);
        console.log(`Nome: ${this._nome}`);
        console.log(`Tipo: ${tipoProduto}`);
        console.log(`Preço: R$ ${this._preco.toFixed(2)}`);
        console.log(`Estoque: ${this._estoque} unidades`); // Adicionado
    }
}

import { Produto } from "./Loja";

export class Livro extends Produto {

    private _autor: string;

    // Construtor
    constructor(
        id: number,
        nome: string,
        tipo: number,
        preco: number,
        estoque: number, 
        autor: string
    ) {
     // Chama o construtor da classe mãe
        super(id, nome, tipo, preco, estoque);
        this._autor = autor;
    }

    // Getter e Setter
    public get autor(): string {
        return this._autor;
    }

    public set autor(value: string) {
        this._autor = value;
    }

    //Implementação dos Métodos 

    public aplicarDesconto(percentual: number): void {
    //no maximo 10%

        if (percentual > 10) {
            console.log("\nDesconto máximo para livros é 10%. Aplicando 10%...");
            percentual = 10;
        }

        const desconto = this.preco * (percentual / 100);
        this.preco = this.preco - desconto;
        console.log(`\nDesconto de ${percentual}% aplicado! Novo preço: R$ ${this.preco.toFixed(2)}`);
    }

    public calcularImposto(): number {
    //5% para imposto
        return this.preco * 0.05;
    }

    //Método Visualizar
    public visualizar(): void {
        
        super.visualizar(); 
        console.log(`Autor: ${this._autor}`);
        console.log(`Imposto (aprox.): R$ ${this.calcularImposto().toFixed(2)}`);
    }
}
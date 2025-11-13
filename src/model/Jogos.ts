import { Produto } from "./Loja";

export class Jogos extends Produto {
    private _plataforma: string;

    //Construtor
    constructor(
        id: number,
        nome: string,
        tipo: number,
        preco: number,
        estoque: number, 
        plataforma: string
    ) {
    // Chama o construtor da classe mãe
        super(id, nome, tipo, preco, estoque);
        this._plataforma = plataforma;
    }

    // Getter e Setter
    public get plataforma(): string {
        return this._plataforma;
    }

    public set plataforma(value: string) {
        this._plataforma = value;
    }


    //Implementar os metodos

    public aplicarDesconto(percentual: number): void {

        console.log("\nJogos não possuem desconto aplicável.");
    }

    public calcularImposto(): number {

        return this.preco * 0.25;
    }

    //Método Visualizar
    public visualizar(): void {
        
        super.visualizar();
        console.log(`Plataforma: ${this._plataforma}`);
        console.log(`Imposto (aprox.): R$ ${this.calcularImposto().toFixed(2)}`);
    }
}

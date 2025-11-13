import { ProdutoRepository } from "../repository/ProdutoRepository";
import { Produto } from "../model/Loja";
import { colors } from "../util/Colors";

export class ProdutoController {
    private repository: ProdutoRepository;

    constructor() {
        this.repository = new ProdutoRepository;
    }

    public aplicaDesconto(id: number, percentual: number): void {
        const produto = this.repository.readById(id);
        if (produto) {
            produto.aplicarDesconto(percentual);
            this.repository.update(produto);
        } else {
            console.log(`${colors.fg.red}\nProduto com ID ${id} não foi encontrado.${colors.reset}`)
        }
    }

    public adicionarEstoque(id: number, quantidade: number): void {
        const produto = this.repository.readById(id);
        if (produto) {
            produto.adicionarEstoque(quantidade);
            this.repository.update(produto);
        } else {
            console.log(`${colors.fg.red}\nProduto com ID ${id} não foi encontrado.${colors.reset}`)
        }


    }

    public removerEstoque(id: number, quantidade: number): void {
        const produto = this.repository.readById(id);
        if (produto) {
            produto.removerEstoque(quantidade);
            this.repository.update(produto);
        } else {
            console.log(`${colors.fg.red}\nProduto com ID ${id} não foi encontrado.${colors.reset}`)
        }
    }

    public atualizarPreco(id: number, novoPreco: number): void {
        const produto = this.repository.readById(id);
        if (produto) {
            produto.atualizarPreco(novoPreco);
            this.repository.update(produto);
        } else {
            console.log(`${colors.fg.red}\nProduto com ID ${id} não foi encontrado.${colors.reset}`)
        }
    }

    public cadastrar(produto: Produto): void {
        this.repository.create(produto);
        console.log(`${colors.fg.green}\nProduto '${produto.nome}' (ID: ${produto.id}) cadastrado com sucesso!${colors.reset}`);
    }

    public listarTodos(): Produto[] {
        return this.repository.readAll();
    }

    public consultarPorId(id: number): Produto | null {
        const produto = this.repository.readById(id);
        if (!produto) {
            console.log(`${colors.fg.red}\nProduto com ID ${id} não encontrado.${colors.reset}`);
        }
        return produto;
    }

    public deletar(id: number): void {
        const deletado = this.repository.delete(id);
        if (deletado) {
            console.log(`${colors.fg.green}\nProduto com ID ${id} foi deletado com sucesso.${colors.reset}`);
        } else {
            console.log(`${colors.fg.red}\nProduto com ID ${id} não encontrado.${colors.reset}`);
        }
    }

    public gerarId(): number {
        return this.repository.gerarId();
    }
}

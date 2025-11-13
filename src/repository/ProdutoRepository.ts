import { Produto } from "../model/Loja";

export class ProdutoRepository {

    private produtos: Produto[] = [];
    private idCounter: number = 0;

    public create(produto: Produto): void {
        this.produtos.push(produto);
    }

    public readAll(): Produto[] {
        return this.produtos;
    }

    public readById(id: number): Produto | null {
        const produtoEncontrado = this.produtos.find((produto) => produto.id === id);
        return produtoEncontrado || null;
    }

    public update(produtoAtualizado: Produto): Produto | null {
        const index = this.produtos.findIndex((produto) => produto.id === produtoAtualizado.id);

        if (index !== -1) {
            this.produtos[index] = produtoAtualizado; // Substitui o objeto
            return produtoAtualizado;
        }
        return null; // Não encontrou para atualizar
    }

    public delete(id: number): boolean {
        const index = this.produtos.findIndex((produto) => produto.id === id);

        if (index !== -1) {
            this.produtos.splice(index, 1); // Remove 1 item no índice
            return true;
        }
        return false;
    }

    public gerarId(): number {
        return ++this.idCounter;
    }
}
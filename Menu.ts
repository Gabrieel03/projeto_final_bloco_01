import leia = require("readline-sync")
import { colors } from './src/util/Colors';
import { ProdutoController } from "./src/controller/ProdutoController";
import { Livro } from "./src/model/Livro";
import { Jogos } from "./src/model/Jogos";

export function main() {

    let opcao: number;
    let id, tipo, preco, estoque: number;
    let nome, autor, plataforma: string;

    //Exemplo 
    const controlador = new ProdutoController();
    controlador.cadastrar(
        new Livro(
            controlador.gerarId(), "O Senhor dos Anéis", 1, 59.9, 10, "J.R.R. Tolkien"
        )
    );
    controlador.cadastrar(
        new Jogos(
            controlador.gerarId(), "Elden Ring", 2, 249.9, 5, "PC/PS5/Xbox"
        )
    );

    while (true) {
        console.log(colors.fg.yellow)
        console.log("\n**************************************************");
        console.log("               LOJA VIRTUAL - GEEK");
        console.log("**************************************************");
        console.log("                                                  ");
        console.log("            1 - Listar todos os produtos          ");
        console.log("            2 - Cadastrar novo produto            ");
        console.log("            3 - Consultar produto por ID          ");
        console.log("            4 - Aplicar desconto em produto       ");
        console.log("            5 - Adicionar Estoque                 ");
        console.log("            6 - Registrar Venda (Remover Estoque) ");
        console.log("            7 - Atualizar Preço                   ");
        console.log("            8 - Deletar Produto                   ");
        console.log("            9 - Sair                              ");
        console.log("                                                  ");
        console.log("**************************************************");
        console.log("                                                  ");
        colors.reset;


        console.log("Entre com a opção desejada: ");
        opcao = leia.questionInt("");


        if (opcao == 9) {
            console.log(colors.fg.greenstrong,
                "\nObrigado por entrar na loja! "
            )
            sobre()
            console.log(colors.reset, "");
            process.exit(0);
        }

        switch (opcao) {
            case 1:
                console.log(colors.fg.whitestrong,
                    "\n\nListar todos os produtos: \n\n", colors.reset);

                const listaProdutos = controlador.listarTodos();

                if (listaProdutos.length === 0) {
                    console.log(colors.fg.red, "\nNenhum produto cadastrado.", colors.reset);
                } else {
                    listaProdutos.forEach((produto) => produto.visualizar());
                }

                break;

            case 2:

                console.log(colors.fg.whitestrong, "\nCadastrar novo produto...", colors.reset);
                nome = leia.question("Digite o nome do produto: ");
                preco = leia.questionFloat("Digite o preco do produto: ");
                estoque = leia.questionInt("Digite a quantidade em estoque: ");

                console.log("Selecione o tipo: 1 - Livro | 2 - Jogo");
                tipo = leia.questionInt("");
                id = controlador.gerarId();

                if (tipo === 1) {
                    autor = leia.question("Digite o autor do livro: ");
                    controlador.cadastrar(new Livro(id, nome, tipo, preco, estoque, autor));
                } else if (tipo === 2) {
                    plataforma = leia.question("Digite a plataforma do jogo: ");
                    controlador.cadastrar(new Jogos(id, nome, tipo, preco, estoque, plataforma));
                } else {
                    console.log("\nTipo de produto inválido!");
                }

            case 3:

                console.log(colors.fg.whitestrong, "\nConsultar produto por ID...", colors.reset);
                id = leia.questionInt("Digite o ID do produto: ");

                const produtoEncontrado = controlador.consultarPorId(id);
                if (produtoEncontrado) {
                    produtoEncontrado.visualizar();
                    break;

                }

            case 4:

                console.log(colors.fg.whitestrong, "\nAplicar desconto em produto..." + colors.reset);
                id = leia.questionInt("Digite o ID do produto: ");

                let percentual = leia.questionFloat("Digite o percentual de desconto (ex: 10): ");
                controlador.aplicaDesconto(id, percentual); // O menu só chama o controller
                break;

            case 5:

                console.log(colors.fg.whitestrong, "\nRegistrar Venda (Remover Estoque)..." + colors.reset);
                id = leia.questionInt("Digite o ID do produto: ");

                let quantidadeVenda = leia.questionInt("Digite a quantidade vendida: ");
                controlador.removerEstoque(id, quantidadeVenda); // O menu só chama o controller
                break;

            case 6:
                console.log("\nRegistrar Venda (Remover Estoque)...");
                id = leia.questionInt("Digite o ID do produto: ");

                quantidadeVenda = leia.questionInt("Digite a quantidade vendida: ");
                controlador.removerEstoque(id, quantidadeVenda); // O menu só chama o controller
                break;

            case 7:
                console.log("\nAtualizar Preço...");
                id = leia.questionInt("Digite o ID do produto: ");

                let novoPreco = leia.questionFloat("Digite o novo preco: ");
                controlador.atualizarPreco(id, novoPreco); // O menu só chama o controller
                break;

            case 8:

                console.log("\nDeletar Produto...");
                id = leia.questionInt("Digite o ID do produto a ser deletado: ");
                controlador.deletar(id);

                break;

            default:
                console.log("\nOpção Inválida!");
                break;
        }
        leia.keyInPause("\nPressione qualquer tecla para continuar...");
    }
    function sobre(): void {
        console.log("\n*****************************************************");
        console.log("Projeto Desenvolvido por: Gabriel Andrade de Brito");
        console.log("Gabriel_.Brito@hotmail.com");
        console.log("https://github.com/Gabrieel03/projeto_final_bloco_01");
        console.log("*****************************************************");
    }

    function keyPress(): void {
        console.log(colors.reset, "");
        console.log("\nPressione enter para continuar...");
        leia.prompt();
    }

}

main()
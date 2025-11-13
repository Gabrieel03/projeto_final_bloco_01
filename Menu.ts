import leia = require("readline-sync")
import { colors } from './src/util/Colors';

export function main() {

    let opcao: number;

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


    if(opcao == 9){
        console.log(colors.fg.greenstrong,
            "\nObrigado por entrar na loja! "
        )
        sobre()
        console.log(colors.reset, "");
        process.exit(0);
    }
    
    switch(opcao){
        case 1:
            console.log(colors.fg.whitestrong, 
                    "\n\nCadastrar novo produto: \n\n", colors.reset);
            break;
        
        case 2:
            console.log(colors.fg.whitestrong, 
                    "\n\nListar todos os produtos: \n\n", colors.reset);
            break;
        
        case 3:
            console.log(colors.fg.whitestrong, 
                    "\n\nConsultar produto pot ID: \n\n", colors.reset);
            break;
        
        case 4:
            console.log(colors.fg.whitestrong, 
                    "\n\nAplicar desconto em produto: \n\n", colors.reset);
            break;
        
        case 5:
            console.log(colors.fg.whitestrong, 
                    "\n\nAdicionar Estoque: \n\n", colors.reset);
            break;

            
        case 6:
            console.log(colors.fg.whitestrong, 
                    "\n\nResgistar Venda (Remover estoque): \n\n", colors.reset);
            break;

            
        case 7:
            console.log(colors.fg.whitestrong, 
                    "\n\nAtualizar preco: \n\n", colors.reset);
            break;

            
        case 8:
            console.log(colors.fg.whitestrong, 
                    "\n\nDeletar produto: \n\n", colors.reset);
            break;
        
        case 9:
            console.log("\nSair\n\n");
            break;
        
        default:
            console.log("Opção invalida!")
    }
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
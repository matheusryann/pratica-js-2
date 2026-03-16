import { Categoria, ListaGastosPorCategoria } from "./class.js";
import { valorNegativo, atualizarInterface} from "./utils.js";

// POO
const gastosPorCategoria = new ListaGastosPorCategoria (
    new Categoria("Alimentação"),
    new Categoria("Transporte"),
    new Categoria("Lazer"),
    new Categoria("Outros")
)


// Obter valores do formulário 
const formulario = document.querySelector("form");
formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const valorInformado = formulario.elements.valor.value;
    const categoriaInformada = formulario.elements.categoria.value;

    if(valorNegativo(valorInformado)) {
        alert("O valor não pode ser negativo");
        return;
    }

    const categoria = gastosPorCategoria.obterCategoriaPorNome(categoriaInformada);
    categoria.adicionarValor(valorInformado);


    atualizarInterface(gastosPorCategoria);
    formulario.reset();
}
)

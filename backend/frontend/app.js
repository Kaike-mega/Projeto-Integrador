const API =
"http://localhost:3000/produtos";

async function carregarProdutos(){

    const resposta =
    await fetch(API);

    const produtos =
    await resposta.json();

    const tabela =
    document.getElementById(
        "tabelaProdutos"
    );

    tabela.innerHTML = "";

    let totalItens = 0;

    produtos.forEach(produto => {

        totalItens +=
        Number(produto.quantidade);

        tabela.innerHTML += `

        <tr>

            <td>${produto.id}</td>

            <td>${produto.nome}</td>

            <td>${produto.categoria}</td>

            <td>${produto.quantidade}</td>

            <td>
                R$ ${produto.preco}
            </td>

            <td>

                <button
                onclick="excluirProduto(${produto.id})">

                    Excluir

                </button>

            </td>

        </tr>

        `;

    });

    document.getElementById(
        "totalProdutos"
    ).innerText =
    produtos.length;

    document.getElementById(
        "totalItens"
    ).innerText =
    totalItens;

}

async function salvarProduto(){

    const nome =
    document.getElementById("nome").value;

    const categoria =
    document.getElementById("categoria").value;

    const quantidade =
    document.getElementById("quantidade").value;

    const preco =
    document.getElementById("preco").value;

    await fetch(API, {

        method:"POST",

        headers:{
            "Content-Type":
            "application/json"
        },

        body: JSON.stringify({

            nome,
            categoria,
            quantidade,
            preco

        })

    });

    document
    .getElementById("modal")
    .style.display = "none";

    carregarProdutos();

}

async function excluirProduto(id){

    await fetch(

        `${API}/${id}`,

        {
            method:"DELETE"
        }

    );

    carregarProdutos();

}

carregarProdutos();

const modal = document.getElementById("modal");

document
.getElementById("btnAbrirModal")
.addEventListener("click", () => {
    modal.style.display = "flex";
});

carregarProdutos();
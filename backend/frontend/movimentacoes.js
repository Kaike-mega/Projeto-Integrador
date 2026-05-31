const API =
"http://localhost:3000/produtos";

async function carregarProdutos(){

    const resposta =
    await fetch(API);

    const produtos =
    await resposta.json();

    const select =
    document.getElementById("produto");

    select.innerHTML = `
        <option value="">
            Selecione um produto
        </option>
    `;

    produtos.forEach(produto => {

        select.innerHTML += `

            <option value="${produto.id}">
                ${produto.nome}
            </option>

        `;

    });

}

async function registrarMovimentacao(){

    const produto_id =
    document.getElementById("produto").value;

    const tipo =
    document.getElementById("tipo").value;

    const quantidade =
    document.getElementById("quantidade").value;

    if(!produto_id){

        alert("Selecione um produto");

        return;

    }

    await fetch(
        `${API}/movimentacao`,
        {

            method:"POST",

            headers:{
                "Content-Type":
                "application/json"
            },

            body: JSON.stringify({

                produto_id,
                tipo,
                quantidade

            })

        }
    );

    alert(
        "Movimentação registrada!"
    );

    carregarHistorico();

}

async function carregarHistorico(){

    const resposta =
    await fetch(
        `${API}/movimentacoes`
    );

    const dados =
    await resposta.json();

    const historico =
    document.getElementById(
        "historico"
    );

    historico.innerHTML = "";

    dados.forEach(item => {

        historico.innerHTML += `

        <tr>

            <td>
                ${item.nome}
            </td>

            <td>
                ${item.tipo}
            </td>

            <td>
                ${item.quantidade}
            </td>

            <td>
                ${new Date(
                    item.data_movimentacao
                ).toLocaleString()}
            </td>

        </tr>

        `;

    });

}

carregarProdutos();
carregarHistorico();
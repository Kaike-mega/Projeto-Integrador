const express = require("express");
const router = express.Router();

const db = require("../db");

router.get("/", async (req, res) => {

    try {

        const [rows] = await db.query(
            "SELECT * FROM produtos ORDER BY id DESC"
        );

        res.json(rows);

    } catch (error) {

        res.status(500).json(error);

    }

});

router.post("/", async (req, res) => {

    try {

        const {
            nome,
            categoria,
            quantidade,
            preco
        } = req.body;

        await db.query(
            `INSERT INTO produtos
            (nome,categoria,quantidade,preco)
            VALUES (?,?,?,?)`,
            [
                nome,
                categoria,
                quantidade,
                preco
            ]
        );

        res.json({
            mensagem: "Produto cadastrado"
        });

    } catch (error) {

        res.status(500).json(error);

    }

});

router.delete("/:id", async (req, res) => {

    try {

        const id = req.params.id;

        await db.query(
            "DELETE FROM produtos WHERE id=?",
            [id]
        );

        res.json({
            mensagem: "Produto removido"
        });

    } catch (error) {

        res.status(500).json(error);

    }

});

module.exports = router;

router.get(
"/movimentacoes",
async (req,res)=>{

const [rows] =
await db.query(

`SELECT

m.id,
m.tipo,
m.quantidade,
m.data_movimentacao,
p.nome

FROM movimentacoes m

INNER JOIN produtos p

ON p.id = m.produto_id

ORDER BY m.id DESC`

);

res.json(rows);

});

router.post("/movimentacao", async (req, res) => {

    try {

        const {
            produto_id,
            tipo,
            quantidade
        } = req.body;

        // Salva no histórico
        await db.query(
            `INSERT INTO movimentacoes
            (produto_id, tipo, quantidade)
            VALUES (?, ?, ?)`,
            [
                produto_id,
                tipo,
                quantidade
            ]
        );

        // Atualiza estoque
        if (tipo === "ENTRADA") {

            await db.query(
                `UPDATE produtos
                 SET quantidade = quantidade + ?
                 WHERE id = ?`,
                [
                    quantidade,
                    produto_id
                ]
            );

        } else {

            await db.query(
                `UPDATE produtos
                 SET quantidade = quantidade - ?
                 WHERE id = ?`,
                [
                    quantidade,
                    produto_id
                ]
            );

        }

        res.json({
            mensagem: "Movimentação registrada"
        });

    } catch (error) {

        console.error(error);

        res.status(500).json(error);

    }

});
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

app.use(express.json());

const produtosRoutes =
require("./routes/produtos");

app.use(express.static("frontend"));

app.use(
    "/produtos",
    produtosRoutes
);

app.listen(3000, () => {

    console.log(
        "Servidor rodando em http://localhost:3000"
    );

});

app.get("/", (req, res) => {
    res.send("API do Sistema de Estoque Online");
});
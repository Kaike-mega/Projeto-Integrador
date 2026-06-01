# 📦 Sistema de Controle de Estoque

Sistema web para gerenciamento de estoque desenvolvido com **HTML**, **CSS**, **JavaScript**, **Node.js**, **Express** e **MySQL**.

O objetivo do projeto é permitir o cadastro de produtos, controle de entradas e saídas de estoque e acompanhamento das movimentações realizadas.

---

## 🚀 Funcionalidades

### Dashboard

* Visualização da quantidade total de produtos cadastrados.
* Visualização da quantidade total de itens em estoque.
* Interface moderna e responsiva.

### Produtos

* Cadastro de novos produtos.
* Listagem de produtos cadastrados.
* Exclusão de produtos.
* Atualização automática da tabela.

### Movimentações

* Registro de entrada de produtos.
* Registro de saída de produtos.
* Atualização automática da quantidade em estoque.
* Histórico de movimentações.

### Banco de Dados

* Armazenamento dos produtos.
* Armazenamento do histórico de movimentações.
* Relacionamento entre produtos e movimentações.

---

## 🛠 Tecnologias Utilizadas

### Front-end

* HTML5
* CSS3
* JavaScript

### Back-end

* Node.js
* Express

### Banco de Dados

* MySQL
* MySQL2

---

## 📁 Estrutura do Projeto

```text
estoque-system/

├── backend/
│   ├── server.js
│   ├── db.js
│   ├── package.json
│   └── routes/
│       └── produtos.js
│
├── frontend/
│   ├── index.html
│   ├── produtos.html
│   ├── movimentacoes.html
│   ├── style.css
│   ├── app.js
│   ├── produtos.js
│   └── movimentacoes.js
│
└── banco.sql
```

---

## ⚙️ Instalação

### 1. Clonar o projeto

```bash
git clone <url-do-repositorio>
```

### 2. Entrar na pasta backend

```bash
cd backend
```

### 3. Instalar dependências

```bash
npm install
```

### 4. Configurar o banco de dados

Criar o banco:

```sql
CREATE DATABASE estoque_db;
```

Selecionar o banco:

```sql
USE estoque_db;
```

Criar tabela de produtos:

```sql
CREATE TABLE produtos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    categoria VARCHAR(100),
    quantidade INT NOT NULL,
    preco DECIMAL(10,2) NOT NULL,
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

Criar tabela de movimentações:

```sql
CREATE TABLE movimentacoes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    produto_id INT NOT NULL,
    tipo ENUM('ENTRADA','SAIDA') NOT NULL,
    quantidade INT NOT NULL,
    data_movimentacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (produto_id)
    REFERENCES produtos(id)
);
```

---

## 🔧 Configuração da Conexão

No arquivo `db.js`, configure suas credenciais:

```javascript
const mysql = require("mysql2");

const connection = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "",
    database: "estoque_db"
});

module.exports = connection.promise();
```

---

## ▶️ Executando o Projeto

Iniciar o servidor:

```bash
npm run dev
```

ou

```bash
node server.js
```

Servidor disponível em:

```text
http://localhost:3000
```

---

## 📊 Fluxo do Sistema

1. O usuário cadastra um produto.
2. O produto é armazenado no MySQL.
3. O usuário registra uma movimentação.
4. O sistema salva o histórico da movimentação.
5. O estoque é atualizado automaticamente.
6. As informações são exibidas na interface.

---

## 🎨 Interface

O sistema utiliza uma interface moderna baseada em dashboards administrativos, com:

* Menu lateral de navegação.
* Cards informativos.
* Tabelas organizadas.
* Modal para cadastro de produtos.
* Paleta de cores em tons de verde.

---

## 📌 Melhorias Futuras

* Edição de produtos.
* Pesquisa de produtos.
* Controle de usuários.
* Login e autenticação.
* Relatórios em PDF.
* Exportação para Excel.
* Dashboard com gráficos.
* Controle de categorias.
* Alertas de estoque mínimo.

---

## 👨‍💻 Autor

Projeto desenvolvido para fins de estudo e aprendizado em desenvolvimento web utilizando Node.js, Express e MySQL.

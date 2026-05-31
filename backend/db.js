const mysql = require("mysql2");

const connection = mysql.createPool({

    host: "localhost",
    user: "root",
    password: "082026",
    database: "estoque_db"

});

module.exports = connection.promise();
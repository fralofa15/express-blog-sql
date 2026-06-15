import mysql from "mysql2/promise";

const connection = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Codarotta15$",
    database: "blog"
});

console.log("Connessione al database riuscita");

export default connection;
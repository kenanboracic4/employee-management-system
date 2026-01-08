const mysql = require('mysql2/promise');
require('dotenv').config();

async function test() {
    console.log("Pokušavam se povezati na:", process.env.DB_NAME);
    
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        });

        console.log("Konekcija uspješna!");
        
        
        const [rows] = await connection.execute("SHOW TABLES");
        console.log("Tabele u bazi:", rows.map(r => Object.values(r)[0]));
        
        await connection.end();
    } catch (err) {
        console.error("❌ Greška pri povezivanju:");
        console.error("Poruka:", err.message);
        console.error("Kod greške:", err.code);
    }
}

test();
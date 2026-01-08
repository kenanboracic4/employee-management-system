const db = require('../config/db');

module.exports = {
    async registerAdmin(data) {
        const sql = `INSERT INTO admin_user (username, password) VALUES (?, ?)`;
        const [rows] = await db.query(sql, [data.username, data.password]);
        return rows[0];
    },

    async getAdmin(username) {
        const sql = `SELECT * FROM admin_user WHERE username = ?`;
        const [rows] = await db.query(sql, [username]);
        return rows[0];
    },
    async runGlobalPayout() {

        const sql = `CALL generisi_mjesecne_isplate()`;
        await db.query(sql);
        return { message: "Sistem je uspješno proknjižio plate za sve radnike koristeći kursor!" };
    },

    async getAnomalies() {

        const sql = `SELECT * FROM ANOMALIJE_LOG ORDER BY datum_detekcije DESC LIMIT 5`;
        const [rows] = await db.query(sql);
        return rows;
    }

}
const db = require('../config/db');

module.exports = {
   async createNewEmployee(data) {
     
    await db.query("INSERT IGNORE INTO ODJELJENJE (sifra, naziv) VALUES (?, ?)", 
        [data.departmentId, data.departmentName]);
    
    await db.query("INSERT IGNORE INTO RADNO_MJESTO (sifra, naziv) VALUES (?, ?)", 
        [data.jobPositionId, data.jobDescription]);

   
    const rukovodilac = data.managerId || null;
    
    const sqlRadnik = `INSERT INTO RADNIK 
        (jmbg, sifra_radnika, ime, prezime, datum_zaposlenja, plata, stimulacija, pol, tip_zaposlenja, odjeljenje_id, radno_mjesto_id, rukovodilac_jmbg) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
    
    await db.query(sqlRadnik, [
        data.jmbg, data.employeeId, data.firstName, data.lastName, 
        data.hireDate, data.baseSalary, data.stimulation || 0, 
        data.gender, data.employmentType, data.departmentId, 
        data.jobPositionId, rukovodilac
    ]);

   
    if (data.languageId && data.languageLevel) {
     
        await db.query("INSERT INTO CERTIFIKAT (radnik_jmbg, jezik_id, stepen_znanja) VALUES (?, ?, ?)", 
            [data.jmbg, data.languageId, data.languageLevel]);
    }

    return { message: "Radnik i certifikat uspješno sačuvani!" };
},
    async getEmployeeCard(jmbg) {

        const sql = `
        SELECT r.*, o.naziv as naziv_odjeljenja, rm.naziv as naziv_mjesta
        FROM RADNIK r
        JOIN ODJELJENJE o ON r.odjeljenje_id = o.sifra
        JOIN RADNO_MJESTO rm ON r.radno_mjesto_id = rm.sifra
        WHERE r.jmbg = ?
    `;
        const [rows] = await db.query(sql, [jmbg]);
        return rows[0];
    },

    async getEmployeePayments(jmbg) {
        const sql = `SELECT * FROM ISPLATA WHERE radnik_jmbg = ? ORDER BY datum_vrijeme_isplate DESC`;
        const [rows] = await db.query(sql, [jmbg]);
        return rows;
    },
    async addPayment(paymentData) {
        const sql = `INSERT INTO ISPLATA (radnik_jmbg, iznos) VALUES (?, ?)`;

        const params = [paymentData.jmbg, paymentData.iznos];
        const [rows] = await db.query(sql, params);
        return rows;
    },
    async getReport(startDate, endDate) {
        const sql = `CALL generisi_izvjestaj(?, ?)`;
        const [rows] = await db.query(sql, [startDate, endDate]);
        return rows[0];
    },
    async getEmployeeCertificates(jmbg) {
    const sql = `
        SELECT j.naziv as jezik, c.stepen_znanja 
        FROM CERTIFIKAT c
        JOIN JEZIK j ON c.jezik_id = j.sifra
        WHERE c.radnik_jmbg = ?
    `;
    const [rows] = await db.query(sql, [jmbg]);
    return rows;
},
async loginEmployee(jmbg, password) {
    const sql = `SELECT * FROM RADNIK WHERE jmbg = ? AND sifra_radnika = ?`;
    const [rows] = await db.query(sql, [jmbg, password]);
    
    if (rows.length > 0) {
        return {
            role: 'RADNIK',
            data: rows[0]
        };
    }
    return null;
}

}
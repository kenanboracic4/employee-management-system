const adminService = require('../services/adminService.js');
const employeeService = require('../services/employeeService.js');

module.exports = {
    async registerAdmin(req, res) {
        const data = req.body;
        const result = await adminService.registerAdmin(data);
        res.send(result);
    },
    async getAdmin(req, res) {
        const { username, password } = req.body;


        const admin = await adminService.getAdmin(username, password);
        if (admin) {
            return res.send({
                role: 'ADMIN',
                username: admin.username
            });
        }


        const employee = await employeeService.loginEmployee(username, password);
        if (employee) {
            return res.send(employee);
        }

        res.status(401).send({ message: "Pogrešni podaci!" });
    },
    async runGlobalPayout(req, res) {
        const result = await adminService.runGlobalPayout();
        res.send(result);
    },

    async getAnomalies(req, res) {
        const result = await adminService.getAnomalies();
        res.send(result);
    }
}   

const employeeDao = require('../dao/employeeDao.js');

module.exports  ={

    async createNewEmployee(employeeData) {
        return await employeeDao.createNewEmployee(employeeData);
    },
    async getEmployeeCard(jmbg) {
        return await employeeDao.getEmployeeCard(jmbg);
    },
    async getEmployeePayments(jmbg) {
        return await employeeDao.getEmployeePayments(jmbg);
    },
    async addPayment(paymentData) {
        return await employeeDao.addPayment(paymentData);
    },
    async getReport(startDate, endDate) {
        return await employeeDao.getReport(startDate, endDate);
    },
    async getEmployeeCertificates(jmbg) {
        return await employeeDao.getEmployeeCertificates(jmbg);
    },
    async loginEmployee(jmbg, password) {
        return await employeeDao.loginEmployee(jmbg, password);
    },
}
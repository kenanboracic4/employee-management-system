const employeeService = require('../services/employeeService.js');

module.exports = {

    async registerEmployee(req, res) {
        try {
        const registerData = await employeeService.createNewEmployee(req.body);

        res.status(201).json({
            success: true,
            message: "Radnik uspješno registrovan!",
            data: registerData
        });
        } catch (error) {
            console.log(error);
            res.status(500).json({
                success: false,
                message: "Greška pri registrovanju radnika!",
                error: error.message
            });
        }
    },
    async getEmployeeCard(req, res) {
    const { jmbg } = req.params;
    try {
        const employee = await employeeService.getEmployeeCard(jmbg);
       
        
        if (!employee) {
            return res.status(404).json({ success: false, message: "Radnik nije pronađen" });
        }

        const payments = await employeeService.getEmployeePayments(jmbg);
         const certs = await employeeService.getEmployeeCertificates(jmbg);

        res.status(200).json({
            success: true,
            employee,
            payments,
            certificates: certs
        });
} catch (error) {
    console.error("Greška pri dohvatanju kartona:", error);
    res.status(500).json({ success: false, error: error.message });
}
},

async addPayment(req,res){
    try {
        await employeeService.addPayment(req.body);
        res.status(201).json({ success: true, message: "Isplata uspešno proknjižena!" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, error: error.message });
    }
},
async getReport(req, res) {
    try {
      
        const { start, end } = req.query; 
        
        if (!start || !end) {
            return res.status(400).json({ success: false, message: "Nedostaju datumi!" });
        }

        const report = await employeeService.getReport(start, end);
        res.status(200).json({ 
            success: true,
             report: report
             });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, error: error.message });
    }
},


}
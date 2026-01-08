
const express = require('express');
const router = express.Router();

const employeeController = require('../controllers/employeeController.js');

router.get('/', (req, res) => {
    res.send('Hello World!');
});

router.get('/karton/:jmbg', employeeController.getEmployeeCard);
router.get('/admin/izvjestaj', employeeController.getReport);


router.post('/admin/registracijaRadnika', employeeController.registerEmployee);
router.post('/admin/isplata', employeeController.addPayment);


module.exports = router;
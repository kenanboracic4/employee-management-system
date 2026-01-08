const express = require('express');
const router = express.Router();

const adminController = require('../controllers/adminController.js');

router.post('/register', adminController.registerAdmin);
router.post('/login', adminController.getAdmin);
router.post('/runGlobalPayout', adminController.runGlobalPayout);
router.get('/getAnomalies', adminController.getAnomalies);

module.exports = router;
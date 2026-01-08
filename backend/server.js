const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();


const employeeRouter = require('./routes/employee');
const adminRouter = require('./routes/admin');

app.use(cors());
app.use(express.json());

app.use('/employee', employeeRouter);
app.use('/admin', adminRouter);


const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server radi na portu ${PORT}`);
});
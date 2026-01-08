const adminDao = require('../dao/adminDao.js');
const bcrypt = require('bcrypt');

module.exports = {
    async registerAdmin(data){
        const hashedPassword = await bcrypt.hash(data.password, 10);
        return await adminDao.registerAdmin({username: data.username, password: hashedPassword});
    },
   async getAdmin(username, password) {
       
        const admin = await adminDao.getAdmin(username);

        
         
        if (!admin) return null;

      
        const match = await bcrypt.compare(password, admin.password);
        
        if (admin) {
            return admin; 
        }
        
        return null; 
    },
    async runGlobalPayout(data) {
        return await adminDao.runGlobalPayout();
    },

   async getAnomalies(data) {
        return await adminDao.getAnomalies();
    }

}
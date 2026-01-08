import React, { useState } from 'react';
import axios from 'axios';
import '../css/AdminForm.css';

const AdminEmployeeEntry = () => {
    const [formData, setFormData] = useState({
       
        employeeId: '',    
        firstName: '',        
        lastName: '',        
        jmbg: '',            
        hireDate: '',         
        baseSalary: '',       
        stimulation: '0',    
        gender: 'Musko',      
        employmentType: 'Redovan',
        managerId: '', 

       
        departmentId: '',    
        departmentName: '',   
        jobPositionId: '',    
        jobDescription: '',   
        
       
        languageId: '', 
        languageLevel: '' 
    });

    const [isSuccess, setIsSuccess] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({ ...prevState, [name]: value }));
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        
        
        const payload = {
            ...formData,
            managerId: formData.managerId.trim() === "" ? null : formData.managerId
        };

        try {
            const response = await axios.post('http://localhost:5000/employee/admin/registracijaRadnika', payload);
            setIsSuccess(true);
           
        } catch (error) {
            console.error(error);
            const errorMsg = error.response?.data?.error || "";
            
            if (errorMsg.includes('foreign key constraint fails')) {
                alert("Greška: JMBG rukovodioca ili šifra odjeljenja ne postoji u bazi!");
            } else {
                alert("Greška pri spašavanju: " + errorMsg);
            }
        }
    };

    return (
        <div className="admin-wrapper">
            <form className="modern-glass-form" onSubmit={handleFormSubmit}>
                <div className="form-header">
                    <h1> Registracija Radnika </h1>
                    <p>Unos novog radnika, radnog mjesta i certifikata</p>
                </div>

                <div className="form-sections-grid">
                   
                    <div className="form-section">
                        <h3>Lični Podaci</h3>
                        <div className="input-row">
                            <input name="employeeId" placeholder="Šifra Radnika " onChange={handleChange} required />
                            <input name="jmbg" placeholder="JMBG" onChange={handleChange} required maxLength="13" />
                        </div>
                        <div className="input-row">
                            <input name="firstName" placeholder="Ime" onChange={handleChange} required />
                            <input name="lastName" placeholder="Prezime" onChange={handleChange} required />
                        </div>
                        <div className="input-row">
                             <select name="gender" onChange={handleChange}>
                                <option value="Musko">Muško</option>
                                <option value="Zensko">Žensko</option>
                            </select>
                            <div className="date-input-group">
                                <label className="date-label">Zaposlen od:</label>
                                <input name="hireDate" type="date" onChange={handleChange} required />
                            </div>
                        </div>
                    </div>

                   
                    <div className="form-section">
                        <h3>Hijerarhija i Jezici</h3>
                        <input 
                            name="managerId" 
                            placeholder="JMBG Rukovodioca (Opcionalno)" 
                            onChange={handleChange} 
                        />
                        <div className="input-row" style={{marginTop: '15px'}}>
                            <input 
                                name="languageId" 
                                type="number" 
                                placeholder="ID Jezika" 
                                onChange={handleChange} 
                            />
                            <input 
                                name="languageLevel" 
                                placeholder="Nivo (npr. B2)" 
                                onChange={handleChange} 
                            />
                        </div>
                    </div>

                   
                    <div className="form-section">
                        <h3>Organizacija</h3>
                        <div className="input-row">
                            <input name="departmentId" type="number" placeholder="Šifra Odjeljenja" onChange={handleChange} required />
                            <input name="departmentName" placeholder="Naziv Odjeljenja" onChange={handleChange} required />
                        </div>
                        <div className="input-row">
                            <input name="jobPositionId" type="number" placeholder="Šifra Pozicije" onChange={handleChange} required />
                            <input name="jobDescription" placeholder="Naziv Pozicije" onChange={handleChange} required />
                        </div>
                    </div>

                   
                    <div className="form-section">
                        <h3>Ugovor i Plata</h3>
                        <div className="input-row">
                            <input name="baseSalary" type="number" step="0.01" placeholder="Osnovna Plata" onChange={handleChange} required />
                            <input name="stimulation" type="number" step="0.01" placeholder="Stimulacija" onChange={handleChange} />
                        </div>
                        <select name="employmentType" onChange={handleChange}>
                            <option value="Redovan">Redovan</option>
                            <option value="Konsultant">Konsultant</option>
                        </select>
                    </div>
                </div>
                {isSuccess && <p style={{textAlign: 'center', color: 'green', fontSize: '1rem'}}>Uspješno registrovan radnik!</p>}
                <button type="submit" className="glow-submit-btn">Registruj</button>
            </form>
        </div>
    );
};

export default AdminEmployeeEntry;
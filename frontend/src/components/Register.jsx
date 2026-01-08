import React, { useState } from 'react';
import axios from 'axios';
import '../css/AdminForm.css';

const RegisterAdmin = () => {
    const [formData, setFormData] = useState({ username: '', password: '' });

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/admin/register', formData);
            alert("Admin uspješno registrovan!");
        } catch (err) {
            alert("Greška pri registraciji!");
        }
    };

    return (
        <div className="admin-wrapper">
            <form className="modern-glass-form" style={{maxWidth: '400px'}} onSubmit={handleRegister}>
                <div className="form-header">
                    <h1>Novi Admin</h1>
                    <p>Registracija novog admina</p>
                </div>
                <div className="form-section">
                    <input 
                        placeholder="Admin Username" 
                        onChange={(e) => setFormData({...formData, username: e.target.value})} 
                        required 
                    />
                    <input 
                        type="password" 
                        placeholder="Admin Lozinka" 
                        onChange={(e) => setFormData({...formData, password: e.target.value})} 
                        required 
                    />
                    <button type="submit" className="glow-submit-btn">Kreiraj Admina</button>
                </div>
            </form>
        </div>
    );
};

export default RegisterAdmin;
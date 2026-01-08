import React, { useState } from 'react';
import axios from 'axios';
import '../css/AdminForm.css';

const paymentEntry = () => {
    const [payment, setPayment] = useState({ jmbg: '', redniBroj: '', iznos: '' });
    const [isPayment, setIsPayment] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/employee/admin/isplata', payment);

            setPayment({jmbg: '', redniBroj: '', iznos: ''});
            setIsPayment(true);
        } catch (err) {
            alert("Greška: " + err.response.data.error);
        }
    };

    return (
        <div className="admin-wrapper"> 
            <form className="modern-glass-form" onSubmit={handleSubmit} style={{maxWidth: '500px'}}>
                <div className="form-header">
                    <h1>Nova Isplata</h1>
                    <p>Ručni unos isplate</p>
                </div>
                <div className="form-section">
                    <input placeholder="JMBG Radnika" onChange={e => setPayment({...payment, jmbg: e.target.value})} required />
                    <div className="input-row" style={{marginTop: '15px'}}>
                        <input type="number" step="0.01" placeholder="Iznos (KM)" onChange={e => setPayment({...payment, iznos: e.target.value})} required />
                    </div>
                </div>
                <button type="submit" className="glow-submit-btn">Potvrdi isplatu</button>
                {isPayment && <p style={{textAlign: 'center', color: 'green', fontSize: '1rem'}}>Isplata uspješno dodata!</p>}
            </form>
        </div>
    );
};

export default paymentEntry;
import React, { useState } from 'react';
import axios from 'axios';
import '../css/AdminForm.css';

const GlobalPayout = () => {
    const [status, setStatus] = useState('');
    const [loading, setLoading] = useState(false);

    const handlePayout = async () => {
        setLoading(true);
        setStatus('Pokretanje SQL kursora i obračun plata...');
        try {
            const res = await axios.post('http://localhost:5000/admin/runGlobalPayout');
            setStatus(res.data.message);
        } catch (err) {
            setStatus('Greška pri izvršavanju procedure u bazi.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="admin-wrapper">
            <div className="modern-glass-form" style={{textAlign: 'center', maxWidth: '600px'}}>
                <div className="form-header">
                    <h1>Masovna Isplata</h1>
                    <p>Akcija koja ce obraćunati plate za sve radnike u sistemu.</p>
                </div>
                
                <div className="payout-status-box" style={{margin: '20px 0', padding: '20px', background: 'rgba(0,0,0,0.2)', borderRadius: '15px', color: '#38bdf8'}}>
                    {status || "Sistem spreman za obračun."}
                </div>

                <button 
                    onClick={handlePayout} 
                    className="glow-submit-btn"
                    disabled={loading}
                >
                    {loading ? 'OBRADA U TOKU...' : ' POKRENI OBRAČUN'}
                </button>
            </div>
        </div>
    );
};

export default GlobalPayout;
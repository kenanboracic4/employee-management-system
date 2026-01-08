import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AnomaliesList = () => {
    const [anomalies, setAnomalies] = useState([]);

    useEffect(() => {
        const fetchAnomalies = async () => {
            try {
                const res = await axios.get('http://localhost:5000/admin/getAnomalies');
                setAnomalies(res.data);
            } catch (err) {
                console.error("Greška pri dohvatanju anomalija.");
            }
        };
        fetchAnomalies();
    }, []);

    return (
        <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
        <div className="modern-glass-form" style={{marginTop: '30px', border: '1px solid rgba(239, 68, 68, 0.3)', fontFamily: 'Plus Jakarta Sans', 
            display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column', gap: '20px', padding: '40px 20px'
        }}>
            <h3 style={{color: '#ef4444', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px', textAlign: 'center'}}>
                Detektovane Anomalije 
            </h3>
            <div className="anomaly-grid" style={{display: 'flex', flexDirection: 'column', gap: '10px'}}>
                {anomalies.length > 0 ? anomalies.map((item) => (
                    <div key={item.id} style={{
                        background: 'rgba(15, 23, 42, 0.6)',
                        padding: '15px',
                        borderRadius: '12px',
                        borderLeft: '4px solid #ef4444',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}>
                        <div>
                            <span style={{color: '#94a3b8', fontSize: '0.8rem'}}>RADNIK:</span>
                            <div style={{color: '#fff', fontWeight: '600'}}>{item.radnik_jmbg}</div>
                        </div>
                        <div style={{color: '#f87171', fontSize: '0.9rem', flex: 1, paddingLeft: '20px'}}>
                            {item.opis_anomalije}
                        </div>
                        <div style={{color: '#475569', fontSize: '0.8rem'}}>
                            {new Date(item.datum_detekcije).toLocaleDateString()}
                        </div>
                    </div>
                )) : (
                    <p style={{color: '#94a3b8', textAlign: 'center'}}>Nema registrovanih anomalija u bazi.</p>
                )}
            </div>
        </div>
        </div>
    );
};

export default AnomaliesList;
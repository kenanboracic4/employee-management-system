import React, { useState } from 'react';
import axios from 'axios';
import '../css/AdminForm.css';

const Report = () => {
    const [period, setPeriod] = useState({ od: '', do: '' });
    const [data, setData] = useState(null);

    const generisiIzvjestaj = async () => {
        if (!period.od || !period.do) {
            alert("Molimo odaberite oba datuma!");
            return;
        }

        try {
        
            const res = await axios.get(`http://localhost:5000/employee/admin/izvjestaj?start=${period.od}&end=${period.do}`);
            
           
            if (res.data.report && res.data.report.length > 0) {
                setData(res.data.report[0]);
            } else {
                alert("Nema isplata u zadanom periodu.");
                setData(null);
            }
        } catch (err) {
            console.error(err);
            alert("Greška pri generisanju izvještaja.");
        }
    };

    return (
        <div className="admin-wrapper">
            <div className="modern-glass-form" style={{maxWidth: '800px'}}>
                <div className="form-header">
                    <h1>Izvještaji Sistema</h1>
                    <p>Statistički pregled isplata za odabrani vremenski period</p>
                </div>

                <div className="form-section">
                    <h3>Odabir Perioda</h3>
                    <div className="input-row">
                        <div className="date-input-group">
                            <label className="date-label">Od:</label>
                            <input type="date" onChange={(e) => setPeriod({...period, od: e.target.value})} />
                        </div>
                        <div className="date-input-group">
                            <label className="date-label">Do:</label>
                            <input type="date" onChange={(e) => setPeriod({...period, do: e.target.value})} />
                        </div>
                    </div>
                    <button className="glow-submit-btn" onClick={generisiIzvjestaj}>Pokreni</button>
                </div>

                {data && (
                    <div className="form-sections-grid" style={{marginTop: '30px'}}>
                        <div className="form-section stat-card">
                            <h3>Broj isplata</h3>
                            <h2 style={{color: '#38bdf8', fontSize: '2.5rem'}}>{data.broj_isplata}</h2>
                        </div>
                        <div className="form-section stat-card">
                            <h3>Ukupno isplaćeno</h3>
                            <h2 style={{color: '#38bdf8', fontSize: '2.5rem'}}>{data.ukupno || 0} KM</h2>
                        </div>
                        <div className="form-section stat-card">
                            <h3>Prosječna isplata</h3>
                            <h2 style={{color: '#38bdf8', fontSize: '2.5rem'}}>{parseFloat(data.prosjek || 0).toFixed(2)} KM</h2>
                        </div>
                        <div className="form-section stat-card">
                            <h3>Maksimalna isplata</h3>
                            <h2 style={{color: '#38bdf8', fontSize: '2.5rem'}}>{data.maksimalna || 0} KM</h2>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Report;
import React, { useState } from 'react';
import axios from 'axios';
import '../css/AdminForm.css'; 

const KartonRadnika = () => {
    const [searchJmbg, setSearchJmbg] = useState('');
    const [employee, setEmployee] = useState(null);
    const [payments, setPayments] = useState([]);
    const [certificates, setCertificates] = useState([]); 

    const handleSearch = async () => {
        if (!searchJmbg) {
            alert("Molimo unesite JMBG!");
            return;
        }
        try {
            const res = await axios.get(`http://localhost:5000/employee/karton/${searchJmbg}`);
            
          
            setEmployee(res.data.employee);
            setPayments(res.data.payments);
            setCertificates(res.data.certificates || []); 
        } catch (err) {
            console.error(err);
            alert("Radnik nije pronađen ili je došlo do greške na serveru!");
            setEmployee(null);
        }
    };

    return (
        <div className="admin-wrapper">
            <div className="modern-glass-form" style={{ maxWidth: '1000px' }}>
                <div className="form-header">
                    <h1>Karton Radnika</h1>
                    <p>Pregled ličnih podataka, isplata i certifikata</p>
                    <div className="input-row" style={{ justifyContent: 'center', marginTop: '20px' }}>
                        <input 
                            style={{ width: '300px' }} 
                            placeholder="Unesi JMBG radnika..." 
                            value={searchJmbg}
                            onChange={(e) => setSearchJmbg(e.target.value)}
                        />
                        <button className="glow-submit-btn" style={{ marginTop: 0, width: '150px' }} onClick={handleSearch}>
                            Traži
                        </button>
                    </div>
                </div>

                {employee && (
                    <div className="form-sections-grid">
                     
                        <div className="form-section">
                            <h3>Lični Podaci</h3>
                            <div style={{ lineHeight: '1.8' }}>
                                <p><strong>Ime i prezime:</strong> {employee.ime} {employee.prezime}</p>
                                <p><strong>JMBG:</strong> {employee.jmbg}</p>
                                <p><strong>Odjeljenje:</strong> {employee.naziv_odjeljenja || employee.odjeljenje_id}</p>
                                <p><strong>Pozicija:</strong> {employee.naziv_mjesta || employee.radno_mjesto_id}</p>
                                <p><strong>Tip zaposlenja:</strong> {employee.tip_zaposlenja}</p>
                            </div>
                        </div>
                        
                      
                        <div className="form-section">
                            <h3>Certifikati i Jezici</h3>
                            {certificates.length > 0 ? (
                                <ul style={{ listStyle: 'none', padding: 0 }}>
                                    {certificates.map((c, idx) => (
                                        <li key={idx} style={{ 
                                            background: 'rgba(56, 189, 248, 0.1)', 
                                            padding: '10px', 
                                            borderRadius: '8px', 
                                            marginBottom: '8px',
                                            borderLeft: '4px solid #38bdf8',
                                            color: '#38bdf8'
                                        }}>
                                            <strong style={{color: '#38bdf8'}}>{c.jezik}:</strong> {c.stepen_znanja}
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p style={{ color: '#94a3b8', fontStyle: 'italic' }}>Nema evidentiranih certifikata.</p>
                            )}
                        </div>

                       
                        <div className="form-section" style={{ gridColumn: 'span 2' }}>
                            <h3>Pregled Isplata</h3>
                            <div style={{ overflowX: 'auto' }}>
                                <table style={{ width: '100%', color: 'white', borderCollapse: 'collapse', marginTop: '10px' }}>
                                    <thead>
                                        <tr style={{ borderBottom: '2px solid #38bdf8', textAlign: 'left' }}>
                                            <th style={{ padding: '12px' }}>Br. Isplate</th>
                                            <th style={{ padding: '12px' }}>Datum i Vrijeme</th>
                                            <th style={{ padding: '12px' }}>Iznos (KM)</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {payments.length > 0 ? (
                                            payments.map((p, index) => (
                                                <tr key={p.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                                                    <td style={{ padding: '12px' }}>{p.redni_broj || index + 1}</td>
                                                    <td style={{ padding: '12px' }}>{new Date(p.datum_vrijeme_isplate).toLocaleString()}</td>
                                                    <td style={{ padding: '12px', fontWeight: 'bold', color: '#38bdf8' }}>{p.iznos} KM</td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="3" style={{ padding: '20px', textAlign: 'center', color: '#94a3b8' }}>
                                                    Nema zabilježenih isplata za ovog radnika.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default KartonRadnika;
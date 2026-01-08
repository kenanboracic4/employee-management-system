import React from 'react';
import { Link } from 'react-router-dom';
import '../css/Dashboard.css';

const Dashboard = () => {
    const cards = [
        { title: 'Novi Radnik', desc: 'Registracija novog radnika', path: '/admin/novi-radnik'  },
        { title: 'Pojedinačna Isplata', desc: 'Ručni unos isplate', path: '/admin/isplate' },
        { title: 'Karton Radnika', desc: 'Pregled kartona radnika', path: '/admin/karton'  },
        { title: 'Izvještaji', desc: 'Pregled izvještaja', path: '/admin/izvjestaj'  },
        { title: 'Sistem Admini', desc: 'Registracija novog admina', path: '/admin/registracija'},
        { title: 'Masovna Isplata', desc: 'Globalna isplata', path: '/admin/masovna-isplata'  },
        { title: 'Detektovane Anomalije', desc: 'Pregled anomalija', path: '/admin/anomalije' }
    ];

    return (
        <div className="admin-wrapper" style={{ flexDirection: 'column', gap: '30px', padding: '40px 20px' }}>
            <div className="dashboard-container">
                <div className="form-header">
                    <h1>Sistemski Panel</h1>
                    <p>Upravljanje bazom podataka i poslovnim procesima</p>
                </div>
                
               
                <div className="dashboard-grid">
                    {cards.map((card, index) => (
                        <Link to={card.path} key={index} className="dashboard-card">
                            <div className="card-icon">{card.icon}</div>
                            <div className="card-content">
                                <h3>{card.title}</h3>
                                <p>{card.desc}</p>
                            </div>
                            <div className="card-arrow">→</div>
                        </Link>
                    ))}
                </div>

              
              
            </div>
        </div>
    );
};

export default Dashboard;
import React from 'react';
import '../css/Header.css';

const Header = ({ auth, onLogout }) => {
    return (
        <header className="modern-header">
            <div className="header-logo">
                
                <a href="/"><span className="logo-text">EVIDENCIJA <span className="highlight">RADNIKA</span></span></a>
            </div>

            <div className="header-user-info">
                <div className="user-details">
                    <span className="user-role">{auth?.role === 'ADMIN' ? 'Administrator' : 'Radnik'}</span>
                    <span className="user-name">{auth?.data?.ime || auth?.data?.username}</span>
                </div>
                <button className="logout-simple-btn" onClick={onLogout}>
                    Odjavi se
                </button>
            </div>
        </header>
    );
};

export default Header;
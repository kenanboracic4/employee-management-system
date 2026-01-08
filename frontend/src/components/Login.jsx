import React, { useState } from 'react';
import axios from 'axios';
import '../css/AdminForm.css';

const Login = ({ setAuth }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [isLoginError, setIsLoginError] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setIsLoginError(false);
        setIsLoading(true);

        try {
            const res = await axios.post('http://localhost:5000/admin/login', { 
                username, 
                password 
            });
            
            if (res.data) {
                localStorage.setItem('user', JSON.stringify(res.data));
                setAuth(res.data);
            }
        } catch (err) {
            setIsLoginError(true);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="admin-wrapper">
            <form className="modern-glass-form" onSubmit={handleLogin} style={{maxWidth: '400px'}}>
                <div className="form-header">
                    <h1>Prijavi se</h1>
                    <p>Unesite podatke za pristup</p>
                </div>

                <div className="form-section">
                    <input 
                        type="text"
                        placeholder="Korisničko ime ili JMBG" 
                        value={username}
                        onChange={e => setUsername(e.target.value)} 
                        required 
                    />
                    <div style={{ marginTop: '15px' }}>
                        <input 
                            type="password" 
                            placeholder="Lozinka ili Šifra radnika" 
                            value={password}
                            onChange={e => setPassword(e.target.value)} 
                            required 
                        />
                    </div>
                </div>

                {isLoginError && (
                    <div style={{ color: '#ff4d4d', textAlign: 'center', marginTop: '15px' }}>
                        Neispravni podaci. Pokušajte ponovo.
                    </div>
                )}

                <button type="submit" className="glow-submit-btn" disabled={isLoading}>
                    {isLoading ? 'Provjera...' : 'PRIJAVI SE'}
                </button>
            </form>
        </div>
    );
};

export default Login;
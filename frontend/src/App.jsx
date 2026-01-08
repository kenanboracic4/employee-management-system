import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Login from './components/Login';
import Header from './components/header';
import AdminEmployeeEntry from './components/workerCard'; 
import RegisterAdmin from './components/Register';       
import CardEmployee from './components/employeeCard';
import PaymentEntry from './components/paymentEntry';
import Report from './components/report';
import Dashboard from './components/Dashboard';
import GlobalPayout from "./components/GlobalPayout";
import AnomaliesList from "./components/AnomaliesList";


import './App.css';

function App() {
  const [auth, setAuth] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setAuth(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setAuth(null);
  };

  if (loading) return <div>Učitavanje...</div>;

  return (
    <Router>
      <div className="app-container">
        {!auth ? (
          <Routes>
            <Route path="/login" element={<Login setAuth={setAuth} />} />
            <Route path="*" element={<Navigate to="/login" />} />
          </Routes>
        ) : (
          <>
            <Header auth={auth} onLogout={handleLogout} />
            <main className="main-content">
              <Routes>
               
                {auth.role === 'ADMIN' && (
                  <>
                    <Route path="/admin/dashboard" element={<Dashboard />} />
                    <Route path="/admin/novi-radnik" element={<AdminEmployeeEntry />} />
                    <Route path="/admin/registracija" element={<RegisterAdmin />} />
                    <Route path="/admin/isplate" element={<PaymentEntry />} />
                    <Route path="/admin/karton" element={<CardEmployee />} />
                    <Route path="/admin/izvjestaj" element={<Report />} />
                    <Route path="/admin/masovna-isplata" element={<GlobalPayout />} />
                    <Route path="/admin/anomalije" element={<AnomaliesList />} />
                  
                    <Route path="*" element={<Navigate to="/admin/dashboard" />} />
                  </>
                )}

              
                {auth.role === 'RADNIK' && (
                  <>
                    <Route path="/moj-karton" element={<CardEmployee userJmbg={auth.data.jmbg} />} />
                    <Route path="*" element={<Navigate to="/moj-karton" />} />
                  </>
                )}
              </Routes>
            </main>
          </>
        )}
      </div>
    </Router>
  );
}

export default App;
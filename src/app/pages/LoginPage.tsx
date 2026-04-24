import React from 'react';
import { useNavigate } from 'react-router-dom';

export function LoginPage() {
    const navigate = useNavigate();

    // Fonction pour rediriger selon le choix
    const handleNavigation = (path: string) => {
        navigate(path);
    };

    return (
        <div style={{ 
            height: '100vh', 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            backgroundColor: '#f0f2f5',
            fontFamily: 'Segoe UI, sans-serif'
        }}>
            <div style={{ 
                background: 'white', 
                padding: '40px', 
                borderRadius: '20px', 
                boxShadow: '0 10px 25px rgba(0,0,0,0.1)', 
                textAlign: 'center',
                width: '400px'
            }}>
                <h1 style={{ color: '#1a3a5a', marginBottom: '10px' }}>CS LE SAVOIR</h1>
                <p style={{ color: '#7f8c8d', marginBottom: '30px' }}>Plateforme de gestion scolaire</p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    
                    {/* BOUTON ÉLÈVE */}
                    <button 
                        onClick={() => handleNavigation('/dashboard')}
                        style={{ 
                            padding: '15px', 
                            backgroundColor: '#3498db', 
                            color: 'white', 
                            border: 'none', 
                            borderRadius: '10px', 
                            cursor: 'pointer', 
                            fontWeight: 'bold',
                            fontSize: '16px',
                            transition: '0.3s'
                        }}
                    >
                        👨‍🎓 Accès Élève
                    </button>

                    {/* BOUTON ADMINISTRATION */}
                    <button 
                        onClick={() => {
                            const code = prompt("Code secret Administration :");
if (code) {
    fetch('http://localhost:5000/api/check-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: code })
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) navigate('/admin');
        else alert("Code incorrect !");
    });
}
                        }}
                        style={{ 
                            padding: '15px', 
                            backgroundColor: '#e67e22', 
                            color: 'white', 
                            border: 'none', 
                            borderRadius: '10px', 
                            cursor: 'pointer', 
                            fontWeight: 'bold',
                            fontSize: '16px'
                        }}
                    >
                        💼 Accès Administration
                    </button>

                </div>

                <p style={{ marginTop: '30px', fontSize: '12px', color: '#bdc3c7' }}>
                    © 2026 CS LE SAVOIR - Développé par Eléos
                </p>
            </div>
        </div>
    );
}
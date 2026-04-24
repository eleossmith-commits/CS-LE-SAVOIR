import React, { useState, useEffect } from 'react';

export function DashboardPage() {
    const [notes, setNotes] = useState<any[]>([]);
    const [annonce, setAnnonce] = useState('');
    const [planning, setPlanning] = useState<any[]>([]);

    useEffect(() => {
        fetch('http://localhost:5000/api/notes').then(r => r.json()).then(d => setNotes(d));
        fetch('http://localhost:5000/api/annonces').then(r => r.json()).then(d => setAnnonce(d.message));
        fetch('http://localhost:5000/api/emploi').then(r => r.json()).then(d => setPlanning(d));
    }, []);

    return (
        <div style={{ padding: '30px', backgroundColor: '#f9f9f9', minHeight: '100vh', fontFamily: 'Arial' }}>
            <h1 style={{ textAlign: 'center' }}>MON ESPACE ÉLÈVE - CS LE SAVOIR</h1>

            {/* ANNONCE */}
            <div style={{ background: '#fff3cd', padding: '15px', borderRadius: '8px', borderLeft: '5px solid #ffc107', marginBottom: '20px' }}>
                <strong>INFO DIRECTION :</strong> {annonce}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
                {/* TABLEAU NOTES */}
                <div style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
                    <h3>📊 Mes Résultats</h3>
                    <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                        <tr style={{ borderBottom: '2px solid #eee' }}><th style={{ padding: '10px' }}>Matière</th><th>Note</th><th>Coeff</th></tr>
                        {notes.map((n, i) => (
                            <tr key={i} style={{ borderBottom: '1px solid #f9f9f9' }}>
                                <td style={{ padding: '10px' }}>{n.matiere}</td>
                                <td style={{ color: n.note >= 10 ? 'green' : 'red' }}>{n.note}/20</td>
                                <td>{n.coefficient}</td>
                            </tr>
                        ))}
                    </table>
                </div>

                {/* EMPLOI DU TEMPS */}
                <div style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
                    <h3>🗓️ Mon Emploi du Temps</h3>
                    {['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'].map(j => (
                        <div key={j} style={{ marginBottom: '10px' }}>
                            <div style={{ fontWeight: 'bold', color: '#3498db', borderBottom: '1px solid #eee' }}>{j}</div>
                            {planning.filter(p => p.jour === j).map((p, k) => (
                                <div key={k} style={{ fontSize: '12px', padding: '3px' }}>
                                    {p.heure_debut.slice(0,5)} - {p.matiere}
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
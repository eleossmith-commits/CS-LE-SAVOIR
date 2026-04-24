import React, { useState } from 'react';

export function AdminPage() {
    const [noteForm, setNoteForm] = useState({ student_id: 1, matiere: '', note: '', coefficient: '1' });
    const [msg, setMsg] = useState('');
    const [cours, setCours] = useState({ jour: 'Lundi', heure_debut: '', heure_fin: '', matiere: '' });

    const envoyer = (url: string, data: any) => {
        fetch(`http://localhost:5000/api/${url}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        }).then(() => alert("Mise à jour réussie !"));
    };
const [newPass, setNewPass] = useState('');

const changerMdp = () => {
    if(newPass.length < 4) return alert("Trop court !");
    fetch('http://localhost:5000/api/update-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ newPassword: newPass })
    }).then(() => {
        alert("Le mot de passe a été modifié !");
        setNewPass('');
    });
};

// À mettre en bas de ta page Admin :
<div style={{ marginTop: '30px', padding: '20px', background: '#f8d7da', borderRadius: '10px' }}>
    <h3>🔐 Sécurité : Changer le code d'accès</h3>
    <input 
        type="password" 
        placeholder="Nouveau code secret" 
        value={newPass} 
        onChange={e => setNewPass(e.target.value)} 
        style={{ padding: '10px', marginRight: '10px' }}
    />
    <button onClick={changerMdp} style={{ background: '#721c24', color: 'white', padding: '10px' }}>
        Mettre à jour le secret
    </button>
</div>
    return (
        <div style={{ padding: '30px', fontFamily: 'Arial', backgroundColor: '#f4f4f4' }}>
            <h1 style={{ color: '#d35400', textAlign: 'center' }}>PANNEAU DE CONTRÔLE DIRECTION</h1>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                {/* BLOC NOTES */}
                <div style={{ background: 'white', padding: '20px', borderRadius: '10px' }}>
                    <h3>📝 Publier une Note</h3>
                    <input type="text" placeholder="Matière" onChange={e => setNoteForm({...noteForm, matiere: e.target.value})} style={{ display: 'block', width: '90%', marginBottom: '10px', padding: '8px' }} />
                    <input type="number" placeholder="Note" onChange={e => setNoteForm({...noteForm, note: e.target.value})} style={{ width: '40%', padding: '8px' }} />
                    <input type="number" placeholder="Coeff" onChange={e => setNoteForm({...noteForm, coefficient: e.target.value})} style={{ width: '40%', marginLeft: '10px', padding: '8px' }} />
                    <button onClick={() => envoyer('notes', noteForm)} style={{ display: 'block', marginTop: '10px', width: '100%', background: '#d35400', color: 'white', border: 'none', padding: '10px' }}>Enregistrer</button>
                </div>

                {/* BLOC ANNONCES */}
                <div style={{ background: 'white', padding: '20px', borderRadius: '10px' }}>
                    <h3>📢 Message Général</h3>
                    <textarea placeholder="Annonce du jour..." onChange={e => setMsg(e.target.value)} style={{ width: '90%', height: '80px', padding: '8px' }} />
                    <button onClick={() => envoyer('annonces', { message: msg })} style={{ width: '100%', marginTop: '10px', background: '#2c3e50', color: 'white', border: 'none', padding: '10px' }}>Diffuser</button>
                </div>

                {/* BLOC EMPLOI DU TEMPS */}
                <div style={{ background: 'white', padding: '20px', borderRadius: '10px', gridColumn: 'span 2' }}>
                    <h3>🗓️ Programmer l'Emploi du Temps (Semaine Type)</h3>
                    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                        <select onChange={e => setCours({...cours, jour: e.target.value})} style={{ padding: '8px' }}>
                            {['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'].map(j => <option key={j}>{j}</option>)}
                        </select>
                        <input type="time" onChange={e => setCours({...cours, heure_debut: e.target.value})} style={{ padding: '8px' }} />
                        <input type="time" onChange={e => setCours({...cours, heure_fin: e.target.value})} style={{ padding: '8px' }} />
                        <input type="text" placeholder="Matière" onChange={e => setCours({...cours, matiere: e.target.value})} style={{ padding: '8px' }} />
                        <button onClick={() => envoyer('emploi', cours)} style={{ background: '#27ae60', color: 'white', border: 'none', padding: '10px' }}>Ajouter au planning</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
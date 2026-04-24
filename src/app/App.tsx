import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { AuthProvider } from './components/AuthContext';
import { AdminPage } from './pages/AdminPage'; // Vérifie bien le chemin du dossier !

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* La page d'accueil envoie vers le login */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          
          {/* Ta page de connexion */}
          <Route path="/login" element={<LoginPage />} />
          
         {/* L'espace pour la direction */}
<Route path="/admin" element={<AdminPage />} />
 {/* Ton Dashboard (Accès libre pour l'instant) */}
          <Route path="/dashboard" element={<DashboardPage />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
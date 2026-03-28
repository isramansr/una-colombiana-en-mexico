import React, { useEffect, useState } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useGame } from './context/GameContext';
import './App.css';

// Componentes temporales (luego los moveremos a sus propios archivos)
import Onboarding from './pages/Onboarding';
import Countdown from './pages/Countdown';
import Home from './pages/Home';
import Admin from './pages/Admin';
import Missions from './pages/Missions';
import Roulette from './pages/Roulette';
import Diploma from './pages/Documents/Diploma';
import Credential from './pages/Documents/Credential';
import EndOfDay from './pages/EndOfDay';

const PlayerRoutes = () => {
  const { state } = useGame();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Si la fecha de inicio no ha llegado y tiene configurada fecha
    if (state.startDate) {
      const start = new Date(state.startDate);
      const now = new Date();
      if (now < start) {
        setIsReady(false);
      } else {
        setIsReady(true);
      }
    } else {
      // Si el operador no ha puesto start date, por defecto mostramos el onboarding/juego
      setIsReady(true);
    }
  }, [state.startDate]);

  // Si no tiene foto de perfil guardada, forzamos al Onboarding
  if (!state.profilePhoto) {
    return <Onboarding />;
  }

  // Si no es la hora, mostramos la cuenta regresiva
  if (!isReady) {
    return <Countdown targetDate={state.startDate} />;
  }

  // Rutas normales del jugador
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/misiones" element={<Missions />} />
      <Route path="/ruleta" element={<Roulette />} />
      <Route path="/credencial" element={<Credential />} />
      <Route path="/diploma" element={<Diploma />} />
      <Route path="/fin" element={<EndOfDay />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

import TopBar from './components/layout/TopBar';
import { Home as HomeIcon, Target, CircleDashed } from 'lucide-react';
import { Link } from 'react-router-dom';

function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="app-container">
      {/* Background Mesh */}
      <div className="animated-bg">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>
      
      {!isAdminRoute && <TopBar />}
      <Routes>
        <Route path="/admin/*" element={<Admin />} />
        <Route path="/*" element={<PlayerRoutes />} />
      </Routes>
      {!isAdminRoute && <NavigationBar />}
    </div>
  );
}

import { useNavigate } from 'react-router-dom';

const NavigationBar = () => {
  const { state } = useGame();
  const location = useLocation();
  const navigate = useNavigate();
  if (!state.profilePhoto) return null; // No navbar in onboarding
  const path = location.pathname;

  return (
    <nav style={{
      position: 'fixed', bottom: 0, width: '100%', maxWidth: '600px',
      display: 'flex', justifyContent: 'space-around', alignItems: 'center', background: '#FFFFFF',
      padding: '12px 0 calc(15px + env(safe-area-inset-bottom))',
      borderTop: '2px solid var(--border-color)', borderBottom: 'none',
      zIndex: 100, left: '50%', transform: 'translateX(-50%)',
    }}>
      <div onClick={() => navigate('/')} style={{cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', color: path==='/' ? 'var(--primary)' : 'var(--text-muted)'}}>
        <HomeIcon size={28} style={{marginBottom: '4px', transform: path==='/'?'scale(1.1)':'scale(1)', transition: '0.2s'}} />
        <span style={{fontSize: '0.8rem', fontWeight: 700}}>Mapa</span>
      </div>
      <div onClick={() => navigate('/misiones')} style={{cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', color: path==='/misiones' ? 'var(--primary)' : 'var(--text-muted)'}}>
        <Target size={28} style={{marginBottom: '4px', transform: path==='/misiones'?'scale(1.1)':'scale(1)', transition: '0.2s'}} />
        <span style={{fontSize: '0.8rem', fontWeight: 700}}>Misiones</span>
      </div>
      <div onClick={() => navigate('/ruleta')} style={{cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', color: path==='/ruleta' ? 'var(--primary)' : 'var(--text-muted)', position: 'relative'}}>
        <CircleDashed size={32} style={{marginBottom: '4px', color: state.spinsAvailable > 0 ? 'var(--secondary)' : 'inherit', animation: state.spinsAvailable > 0 ? 'pulsePuff 2s infinite' : 'none', transform: path==='/ruleta'?'scale(1.1)':'scale(1)'}} />
        {state.spinsAvailable > 0 && (
          <div style={{position: 'absolute', top: '-5px', right: '-5px', background: 'red', color: 'white', fontSize: '0.7rem', fontWeight: 'bold', width: '20px', height: '20px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            {state.spinsAvailable}
          </div>
        )}
        <span style={{fontSize: '0.75rem', fontWeight: 600}}>Ruleta</span>
      </div>
    </nav>
  );
}

export default App;

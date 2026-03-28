import React, { useEffect } from 'react';
import { useGame } from '../context/GameContext';
import { useNavigate } from 'react-router-dom';
import { getRankByStops } from '../components/layout/TopBar';
import confetti from 'canvas-confetti';

export default function EndOfDay() {
  const { state } = useGame();
  const navigate = useNavigate();

  const rank = getRankByStops(state.completedStops.length);
  const traits = state.personality;
  const dominantTrait = Object.keys(traits).reduce((a, b) => traits[a] > traits[b] ? a : b);
  const traitMap = {
    atrevida: 'Atrevida 🔥', loquilla: 'Loquilla 🤪',
    bailadora: 'Bailadora 💃', curiosa: 'Curiosa 🌶️'
  };

  useEffect(() => {
    // Lanzar Confetti infinito cada x segundos (opcional)
    const interval = setInterval(() => {
      confetti({
        particleCount: 80,
        spread: 120,
        origin: { y: -0.1, x: Math.random() },
        colors: ['#F04E59', '#FFD166', '#06D6A0', '#118AB2']
      });
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="page-container animate-slide-up" style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', 
      minHeight: '80vh', textAlign: 'center'
    }}>
      <h1 style={{fontSize: '3.5rem', marginBottom: '10px', color: 'var(--primary)'}}>¡Día Completado! 🎉</h1>
      <p style={{marginBottom: '30px', fontSize: '1.2rem', opacity: 0.9}}>Has sobrevivido a un día completo de aventuras en México.</p>

      <div className="glass-panel" style={{padding: '30px 20px', width: '100%', marginBottom: '25px'}}>
        <h3 style={{color: 'gray', textTransform: 'uppercase', fontSize: '0.9rem', letterSpacing: '2px'}}>Tu Rango Final</h3>
        <h2 style={{color: 'var(--dark)', fontSize: '1.8rem', marginBottom: '20px'}}>{rank.title} {rank.emoji}</h2>
        
        <div style={{display: 'flex', justifyContent: 'space-around', margin: '20px 0', borderTop: '1px solid var(--glass-border)', paddingTop: '20px'}}>
          <div>
            <span style={{fontSize: '2rem', display: 'block', color: 'var(--primary)'}}>{state.points}</span>
            <span style={{fontSize: '0.8rem', fontWeight: 'bold', color: 'gray', textTransform: 'uppercase'}}>Puntos</span>
          </div>
          <div style={{borderLeft: '1px solid var(--glass-border)', paddingLeft: '20px'}}>
            <span style={{fontSize: '2rem', display: 'block', color: 'var(--accent)'}}>{state.completedMissions.length}</span>
            <span style={{fontSize: '0.8rem', fontWeight: 'bold', color: 'gray', textTransform: 'uppercase'}}>Misiones</span>
          </div>
        </div>

        <h3 style={{color: 'gray', textTransform: 'uppercase', fontSize: '0.9rem', letterSpacing: '2px', marginTop: '20px'}}>Alma Viajera de Hoy</h3>
        <h2 style={{color: 'var(--secondary)', fontSize: '1.5rem'}}>{traitMap[dominantTrait]}</h2>
      </div>

      <div style={{display: 'flex', flexDirection: 'column', gap: '15px', width: '100%'}}>
        <button className="btn-primary" onClick={() => navigate('/credencial')} style={{padding: '16px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px'}}>
          🪪 Ver mi Credencial
        </button>
        <button className="btn-secondary" onClick={() => navigate('/diploma')} style={{padding: '16px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', background: 'transparent'}}>
          📜 Ver mi Diploma
        </button>
      </div>
    </div>
  );
}

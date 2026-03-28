import React from 'react';
import { useGame } from '../../context/GameContext';

const RANKS = [
  { threshold: 0, title: 'Turista Recién Aterrizada', emoji: '✈️' },
  { threshold: 1, title: 'Exploradora Curiosa', emoji: '🔍' },
  { threshold: 2, title: 'Chilanga en Entrenamiento', emoji: '🌮' },
  { threshold: 3, title: 'Taquerísima Oficial', emoji: '🌶️' },
  { threshold: 4, title: 'Casi Mexicana', emoji: '🎉' },
  { threshold: 5, title: 'Mexicana Honoraria', emoji: '🦅' }
];

export const getRankByStops = (stopsCount) => {
  // Return the highest rank where threshold <= stopsCount
  return [...RANKS].reverse().find(r => stopsCount >= r.threshold) || RANKS[0];
};

export default function TopBar() {
  const { state } = useGame();
  
  if (!state.profilePhoto) return null; // No topbar if onboarding

  const currentRank = getRankByStops(state.completedStops.length);
  
  // Try to load the profile photo blob url if it was possible, but for sync we just want an avatar placeholder or small img
  // In a real app we would createObjectURL for the profile photo
  
  return (
    <div style={{
      position: 'sticky', top: 0, zIndex: 50, background: '#FFFFFF',
      borderBottom: '2px solid var(--border-color)', padding: '8px 16px', display: 'flex',
      alignItems: 'center', gap: '12px',
    }}>
      <div style={{
        width: '40px', height: '40px', borderRadius: '12px', background: 'var(--secondary)',
        border: '2px solid rgba(0,0,0,0.1)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', flexShrink: 0,
        boxShadow: '0 3px 0px var(--secondary-dark)'
      }}>
        👩🏽
      </div>
      <div>
        <p style={{fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text-muted)', fontWeight: 700}}>Nivel Actual</p>
        <p style={{fontWeight: 700, fontSize: '1rem', color: 'var(--text-main)', letterSpacing: '-0.2px'}}>{currentRank.title} {currentRank.emoji}</p>
      </div>
      <div style={{marginLeft: 'auto', textAlign: 'right'}}>
        <p style={{fontSize: '0.7rem', fontWeight: 'bold', color: 'var(--text-muted)', letterSpacing: '0.5px'}}>PUNTOS</p>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', background: '#FDF9F3', padding: '2px 10px', borderRadius: '10px', border: '2px solid var(--border-color)' }}>
          <p style={{fontWeight: 800, fontSize: '1rem', color: 'var(--secondary-dark)'}}>{state.points}</p>
          <span style={{fontSize: '0.9rem'}}>🌟</span>
        </div>
      </div>
    </div>
  );
}

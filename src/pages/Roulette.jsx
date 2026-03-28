import React, { useState, useEffect } from 'react';
import { useGame } from '../context/GameContext';
import confetti from 'canvas-confetti';
import './Roulette.css';

export default function Roulette() {
  const { state, updateState } = useGame();
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [showPrize, setShowPrize] = useState(null);

  const prizesList = state.prizes;
  const numSlices = prizesList.length;
  const sliceDeg = 360 / numSlices;

  // Clean old states on unmount just in case
  useEffect(() => {
    return () => {
      setShowPrize(null);
      setSpinning(false);
    };
  }, []);

  const spinWheel = () => {
    if (state.spinsAvailable <= 0 || spinning) return;
    
    setSpinning(true);
    setShowPrize(null);

    // Determines winning index
    let winningIndex = 0;
    
    // Check if operator rigged the game
    if (state.riggedPrize) {
      winningIndex = prizesList.findIndex(p => p.id === state.riggedPrize);
      if (winningIndex === -1) winningIndex = Math.floor(Math.random() * numSlices);
    } else {
      winningIndex = Math.floor(Math.random() * numSlices);
    }

    // Logic: to land the slice at the TOP (0 degrees)
    // The slice is drawn at angle `idx * sliceDeg`.
    // We want `idx * sliceDeg + rotation` to be pointing UP.
    // If the top pointer is at 0 degrees, we need to rotate backwards by `idx * sliceDeg`, 
    // PLUS some full 360 degree spins for effect. Let's do 5 spins (1800 deg).
    
    // Offset para que caiga bien en el centro del rebanado (la mitad del sliceDeg)
    const targetDeg = (5 * 360) + (360 - (winningIndex * sliceDeg)) - (sliceDeg / 2);
    
    // To make it additive each spin so it doesn't spin backwards
    const nextRotation = rotation + targetDeg;
    setRotation(nextRotation);

    // Deduzcamos 1 giro y limpiemos la mentira de operator
    updateState({ 
      spinsAvailable: state.spinsAvailable - 1,
      riggedPrize: null 
    });

    // Wait for animation to finish (e.g., 4000ms from CSS transition)
    setTimeout(() => {
      setSpinning(false);
      setShowPrize(prizesList[winningIndex]);
      
      // Lanzar Confetti 🎉
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#F04E59', '#FFD166', '#06D6A0', '#118AB2']
      });
    }, 4000);
  };

  return (
    <div className="page-container animate-slide-up" style={{textAlign: 'center', display: 'flex', flexDirection: 'column'}}>
      <h2 style={{fontSize: '2rem', marginBottom: '5px'}}>La Ruleta 🎉</h2>
      <p style={{marginBottom: '5px', opacity: 0.8}}>1 giro cuesta {state.operatorSettings.rouletteThreshold} pts.</p>
      <div style={{background: 'var(--card-bg)', padding: '5px 15px', borderRadius: '20px', display: 'inline-block', margin: '0 auto 30px', fontWeight: 'bold'}}>
        Giros disponibles: <span style={{color: state.spinsAvailable > 0 ? 'var(--primary)' : 'inherit', fontSize: '1.2rem'}}>{state.spinsAvailable}</span>
      </div>

      <div className="roulette-wrapper">
        <div className="roulette-pointer">▼</div>
        <div 
          className="roulette-wheel" 
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: spinning ? 'transform 4s cubic-bezier(0.2, 0.8, 0.2, 1)' : 'none',
            background: `conic-gradient(${prizesList.map((p, i) => `${i % 2 === 0 ? 'var(--primary)' : 'var(--secondary)'} ${i * sliceDeg}deg ${(i + 1) * sliceDeg}deg`).join(', ')})`
          }}
        >
          {prizesList.map((prize, i) => {
            const rot = i * sliceDeg + (sliceDeg / 2); // Center of the slice
            const color = i % 2 === 0 ? 'white' : 'var(--dark)';
            
            return (
              <div 
                key={prize.id} 
                className="slice-content"
                style={{
                  transform: `translate(-140px, -20px) rotate(${rot}deg) translateX(50px)`,
                  color: color
                }}
              >
                {prize.label.substring(0, 15)}{prize.label.length > 15 ? '...' : ''}
              </div>
            );
          })}
        </div>
      </div>

      {showPrize && !spinning && (
        <div className="animate-slide-up" style={{
          marginTop: '30px', padding: '20px', background: 'var(--card-bg)',
          borderRadius: '16px', border: '2px solid var(--accent)', boxShadow: '0 10px 20px rgba(6,214,160,0.2)'
        }}>
          <h3 style={{color: 'gray', fontSize: '0.9rem', marginBottom: '10px'}}>¡Te ganaste!</h3>
          <h2 style={{color: 'var(--dark)', fontSize: '1.5rem'}}>{showPrize.label}</h2>
        </div>
      )}

      <button 
        className={state.spinsAvailable > 0 ? "btn-primary spin-btn" : "btn-secondary"} 
        disabled={state.spinsAvailable <= 0 || spinning}
        onClick={spinWheel}
        style={{marginTop: showPrize ? '20px' : '40px', padding: '18px', fontSize: '1.3rem', width: '200px', alignSelf: 'center', opacity: (state.spinsAvailable <= 0 || spinning) ? 0.5 : 1}}
      >
        {spinning ? 'Girando...' : (state.spinsAvailable > 0 ? '¡G I R A R !' : 'Sin giros')}
      </button>
    </div>
  );
}

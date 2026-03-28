import React, { useState, useEffect } from 'react';

export default function Countdown({ targetDate }) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0, hours: 0, minutes: 0, seconds: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(timer);
        // Force reload to state update or trigger re-render in App.jsx
        window.location.reload();
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="page-container animate-slide-up" style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', 
      minHeight: '100vh', background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
      color: 'white', textAlign: 'center'
    }}>
      <div className="glass-panel" style={{
        padding: '50px 30px', background: 'rgba(255,255,255,0.15)',
        border: '1px solid rgba(255,255,255,0.3)', width: '100%', maxWidth: '350px'
      }}>
        <h1 style={{fontSize: '2rem', marginBottom: '10px'}}>La aventura comienza en... ⏳</h1>
        <p style={{marginBottom: '40px', fontSize: '1.1rem', opacity: 0.9}}>Guarda energías, lo vas a necesitar.</p>

        <div style={{display: 'flex', gap: '15px', justifyContent: 'center'}}>
          {[
            { label: 'DÍAS', val: timeLeft.days },
            { label: 'HRS', val: timeLeft.hours },
            { label: 'MIN', val: timeLeft.minutes },
            { label: 'SEG', val: timeLeft.seconds }
          ].map((t, idx) => (
            <div key={idx} style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
              <div style={{
                background: 'white', color: 'var(--primary)',
                width: '60px', height: '60px', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                borderRadius: '12px', fontSize: '1.8rem', fontWeight: 'bold',
                boxShadow: 'var(--shadow-md)'
              }}>
                {String(t.val).padStart(2, '0')}
              </div>
              <span style={{fontSize: '0.8rem', fontWeight: 'bold', marginTop: '8px', letterSpacing: '1px'}}>{t.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

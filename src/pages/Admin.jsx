import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { useNavigate } from 'react-router-dom';
import { db } from '../services/storage';

export default function Admin() {
  const { state, updateState } = useGame();
  const [pin, setPin] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  // Date states
  const [dateInput, setDateInput] = useState('');
  const [timeInput, setTimeInput] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (pin === '290431') {
      setIsAuthenticated(true);
      if (state.startDate) {
        const sd = new Date(state.startDate);
        // Formato util para inputs locales
        setDateInput(sd.toISOString().split('T')[0]);
        setTimeInput(sd.toTimeString().slice(0, 5));
      }
    } else {
      alert('PIN Incorrecto 🚫');
      setPin('');
    }
  };

  const handleSaveStartDate = (e) => {
    e.preventDefault();
    if (dateInput && timeInput) {
      const selectedDate = new Date(`${dateInput}T${timeInput}`);
      updateState({ startDate: selectedDate.getTime() });
      alert('Fecha de inicio guardada con éxito ✅');
    }
  };

  const handleClearProgress = async () => {
    if (window.confirm('🚨 ¿Estás seguro de que quieres borrar ABSOLUTAMENTE TODO el progreso y reinciar la app?')) {
      await db.removeItem('state');
      window.location.href = '/';
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="page-container animate-slide-up" style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '80vh'}}>
        <div className="glass-panel" style={{padding: '40px', textAlign: 'center'}}>
          <h1 style={{color: 'var(--primary)', marginBottom: '10px'}}>Acceso Operador 🕵🏻‍♂️</h1>
          <p style={{marginBottom: '20px', color: 'var(--dark)'}}>Ingresa tu clave de seguridad.</p>
          
          <form onSubmit={handleLogin} style={{display: 'flex', flexDirection: 'column', gap: '15px'}}>
            <input 
              type="password" 
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="PIN numérico"
              style={{
                padding: '16px', fontSize: '24px', borderRadius: '12px', border: '2px solid var(--secondary)',
                textAlign: 'center', letterSpacing: '4px', outline: 'none'
              }}
              pattern="[0-9]*"
              inputMode="numeric"
            />
            <button type="submit" className="btn-primary">Entrar</button>
          </form>
          <button onClick={() => navigate('/')} style={{marginTop: '20px', background: 'transparent', border: 'none', color: 'var(--accent-blue)', textDecoration: 'underline'}}>Volver al inicio</button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container animate-slide-up">
      <h1 style={{marginBottom: '5px'}}>Panel de Operador ⚙️</h1>
      <p style={{marginBottom: '30px', opacity: 0.7}}>Configura los parámetros del viaje.</p>

      <div className="glass-panel" style={{padding: '20px', marginBottom: '20px'}}>
        <h2>1. Inicio del Viaje ✈️</h2>
        <p style={{fontSize: '0.9rem', marginBottom: '15px'}}>Si configuras una fecha futura, la app mostrará una cuenta regresiva para ella hasta esa hora. Si la dejas en blanco, la app entra directo.</p>
        
        <form onSubmit={handleSaveStartDate} style={{display: 'flex', flexDirection: 'column', gap: '10px'}}>
          <label>Fecha de llegada (México):</label>
          <input 
            type="date" 
            value={dateInput}
            onChange={(e) => setDateInput(e.target.value)}
            style={{padding: '12px', borderRadius: '8px', border: '1px solid #ddd'}}
          />
          <label>Hora:</label>
          <input 
            type="time" 
            value={timeInput}
            onChange={(e) => setTimeInput(e.target.value)}
            style={{padding: '12px', borderRadius: '8px', border: '1px solid #ddd'}}
          />
          <button type="submit" className="btn-primary" style={{marginTop: '10px'}}>Guardar Fecha</button>
        </form>
      </div>

      <div className="glass-panel" style={{padding: '20px', marginBottom: '20px'}}>
        <h2>2. Gestionar Paradas 📍</h2>
        <p style={{fontSize: '0.9rem', marginBottom: '15px'}}>Próximamente... aquí podrás inyectar nuevas paradas en tiempo real.</p>
        <button className="btn-secondary" style={{width: '100%'}}>Añadir Parada</button>
      </div>

      <div className="glass-panel" style={{padding: '20px', marginBottom: '20px'}}>
        <h2>3. Trucar Ruleta 🎰</h2>
        <p style={{fontSize: '0.9rem', marginBottom: '15px'}}>Fuerza el resultado del próximo giro sin que ella se dé cuenta.</p>
        <select style={{width: '100%', padding: '12px', borderRadius: '8px', marginBottom: '10px'}}>
          <option value="">(Normal / Aleatorio)</option>
          {state.prizes.map(p => (
            <option key={p.id} value={p.id}>{p.label}</option>
          ))}
        </select>
        <button className="btn-secondary" style={{width: '100%'}}>Aplicar Destino</button>
      </div>

      <div className="glass-panel" style={{padding: '20px', border: '2px solid red', background: 'rgba(255,0,0,0.05)'}}>
        <h2 style={{color: 'red'}}>Zona de Peligro 🚨</h2>
        <button onClick={handleClearProgress} style={{width: '100%', padding: '12px', background: 'red', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer'}}>
          BORRAR TODO EL PROGRESO
        </button>
      </div>

      <div style={{height: '30px'}}></div>
      <button onClick={() => navigate('/')} className="btn-secondary" style={{width: '100%', marginBottom: '40px'}}>Salir de Operador</button>
    </div>
  );
}

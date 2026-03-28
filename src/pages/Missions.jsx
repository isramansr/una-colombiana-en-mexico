import React, { useState, useRef } from 'react';
import { useGame } from '../context/GameContext';
import { useToast } from '../context/ToastContext';
import { saveMedia } from '../services/storage';
import { CheckCircle, Camera, Upload } from 'lucide-react';

export default function Missions() {
  const { state, completeMission } = useGame();
  const { showToast } = useToast();
  
  const [activeMission, setActiveMission] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const fileInputRef = useRef(null);
  const [loading, setLoading] = useState(false);

  const handleMissionClick = (mission) => {
    if (state.completedMissions.includes(mission.id)) return;
    setActiveMission(mission);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhotoPreview(URL.createObjectURL(file));
      window._tempMissionFile = file;
    }
  };

  const submitMission = async () => {
    setLoading(true);
    if (window._tempMissionFile) {
      const key = `mission_${activeMission.id}_${Date.now()}`;
      await saveMedia(key, window._tempMissionFile);
    }
    
    // El Context sumará puntos y detectará si ganamos un nuevo giro de ruleta
    const spinsBefore = state.spinsAvailable;
    completeMission(activeMission.id);
    
    // Note: React state is async, so we manually calculate if we earned a spin to show a toast
    const nextPoints = state.points + activeMission.pts;
    const spinsAfter = Math.floor(nextPoints / state.operatorSettings.rouletteThreshold);
    const spinsCalculatedBefore = Math.floor(state.points / state.operatorSettings.rouletteThreshold);
    
    if (spinsAfter > spinsCalculatedBefore) {
      showToast(`¡Misión completada! +${activeMission.pts} pts 🎯 ¡Giro Desbloqueado! 🎰`, 5000);
    } else {
      showToast(`¡Misión completada! +${activeMission.pts} pts 🎯`);
    }

    setLoading(false);
    setActiveMission(null);
    setPhotoPreview(null);
    window._tempMissionFile = null;
  };

  return (
    <div className="page-container animate-slide-up">
      <h2 style={{fontSize: '1.8rem', marginBottom: '5px'}}>Misiones Libres 🎯</h2>
      <p style={{marginBottom: '20px', opacity: 0.8}}>Retos opcionales que puedes hacer en cualquier momento. ¡Suman muchos puntos!</p>

      {/* Tarjeta de Personalidad Actual */}
      <div className="glass-panel" style={{padding: '15px', marginBottom: '25px', display: 'flex', justifyContent: 'space-around', background: 'linear-gradient(135deg, rgba(240,78,89,0.1) 0%, rgba(255,209,102,0.1) 100%)'}}>
        <div style={{textAlign: 'center'}}><span style={{fontSize:'1.5rem'}}>🔥</span><br/><strong style={{fontSize:'1.1rem'}}>{state.personality.atrevida}</strong></div>
        <div style={{textAlign: 'center'}}><span style={{fontSize:'1.5rem'}}>🤪</span><br/><strong style={{fontSize:'1.1rem'}}>{state.personality.loquilla}</strong></div>
        <div style={{textAlign: 'center'}}><span style={{fontSize:'1.5rem'}}>💃</span><br/><strong style={{fontSize:'1.1rem'}}>{state.personality.bailadora}</strong></div>
        <div style={{textAlign: 'center'}}><span style={{fontSize:'1.5rem'}}>🌶️</span><br/><strong style={{fontSize:'1.1rem'}}>{state.personality.curiosa}</strong></div>
      </div>

      <div style={{display: 'flex', flexDirection: 'column', gap: '15px'}}>
        {state.missions.map(m => {
          const isCompleted = state.completedMissions.includes(m.id);
          
          return (
            <div 
              key={m.id} 
              onClick={() => handleMissionClick(m)}
              className={isCompleted ? "" : "glass-panel"} // Removes glass effect if done to flatten it
              style={{
                padding: '15px', 
                border: isCompleted ? '1px dashed var(--glass-border)' : '1px solid var(--glass-border)',
                background: isCompleted ? 'rgba(255,255,255,0.4)' : 'var(--card-bg)',
                opacity: isCompleted ? 0.7 : 1,
                cursor: isCompleted ? 'default' : 'pointer',
                borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '15px',
                transform: 'translateZ(0)' // hard accel
              }}
            >
              <div style={{fontSize: '2rem'}}>{m.emo}</div>
              <div style={{flex: 1}}>
                <h4 style={{fontSize: '1rem', color: isCompleted ? 'gray' : 'var(--dark)'}}>{m.text}</h4>
                <div style={{display: 'flex', gap: '8px', marginTop: '5px', fontSize: '0.8rem', fontWeight: 'bold'}}>
                  <span style={{color: 'var(--primary)'}}>+{m.pts} pts</span>
                  {m.atr > 0 && <span>🔥x{m.atr}</span>}
                  {m.loq > 0 && <span>🤪x{m.loq}</span>}
                  {m.bai > 0 && <span>💃x{m.bai}</span>}
                  {m.cur > 0 && <span>🌶️x{m.cur}</span>}
                </div>
              </div>
              {isCompleted && <CheckCircle color="var(--accent)" />}
            </div>
          );
        })}
      </div>

      {activeMission && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
          background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(5px)',
          zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px'
        }}>
          <div className="glass-panel animate-slide-up" style={{width: '100%', maxWidth: '400px', padding: '30px 20px', background: 'var(--bg-color)', textAlign: 'center'}}>
            <h1 style={{fontSize: '3rem', margin: '0'}}>{activeMission.emo}</h1>
            <h3 style={{marginBottom: '10px'}}>{activeMission.text}</h3>
            <p style={{marginBottom: '25px', opacity: 0.8, fontSize: '0.9rem'}}>Si tienes evidencia fotográfica puedes subirla (es opcional).</p>

            <div 
              onClick={() => fileInputRef.current.click()}
              style={{
                width: '100%', height: photoPreview ? '200px' : '90px', borderRadius: '12px', 
                border: '2px dashed #bbb', background: photoPreview ? `url(${photoPreview}) center/cover` : 'rgba(0,0,0,0.02)',
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', marginBottom: '25px'
              }}
            >
              {!photoPreview && (
                <>
                  <Camera size={28} color="gray" style={{marginBottom: '5px'}} />
                  <span style={{color: 'gray', fontWeight: '600', fontSize: '0.8rem'}}>Tocar para subir foto opcional</span>
                </>
              )}
            </div>
            <input type="file" accept="image/*" ref={fileInputRef} style={{display: 'none'}} onChange={handleFileChange} />

            <div style={{display: 'flex', gap: '10px'}}>
              <button onClick={() => { setActiveMission(null); setPhotoPreview(null); }} className="btn-secondary" style={{flex: 1, padding: '12px'}}>
                Cancelar
              </button>
              <button onClick={submitMission} disabled={loading} className="btn-primary" style={{flex: 2, padding: '12px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px'}}>
                {loading ? '...' : <>Completada <CheckCircle size={18} /></>}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

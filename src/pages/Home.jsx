import React, { useState, useRef } from 'react';
import { useGame } from '../context/GameContext';
import { useToast } from '../context/ToastContext';
import { saveMedia } from '../services/storage';
import { CheckCircle, Lock, Camera, ArrowRight, Upload } from 'lucide-react';
import { Navigate } from 'react-router-dom';

export default function Home() {
  const { state, updateState, addPoints } = useGame();
  const { showToast } = useToast();

  const [activeStopModal, setActiveStopModal] = useState(null);
  const [magicWord, setMagicWord] = useState('');
  const [photoPreview, setPhotoPreview] = useState(null);
  const fileInputRef = useRef(null);
  const [loading, setLoading] = useState(false);

  // Derive status locally:
  // Sort stops by order
  const sortedStops = [...state.stops].sort((a, b) => a.order - b.order);

  // Encontrar la primera parada que no está en completedStops
  const activeStopIndex = sortedStops.findIndex(s => !state.completedStops.includes(s.id));

  const handleStopClick = (stop, index) => {
    if (state.completedStops.includes(stop.id)) return; // ya completada
    if (index === activeStopIndex) {
      setActiveStopModal(stop);
    } else {
      showToast('Esta parada está bloqueada 🔒');
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhotoPreview(URL.createObjectURL(file));
      window._tempStopFile = file;
    }
  };

  const handleUnlock = async () => {
    if (magicWord.trim().toLowerCase() !== activeStopModal.word.toLowerCase()) {
      showToast('Palabra incorrecta ❌ intenta otra vez.');
      return;
    }

    if (!window._tempStopFile) {
      showToast('¡Falta tu foto/video de evidencia! 📸');
      return;
    }

    setLoading(true);
    const key = `stop_${activeStopModal.id}_${Date.now()}`;
    await saveMedia(key, window._tempStopFile);

    // update game state
    const newCompleted = [...state.completedStops, activeStopModal.id];
    updateState({ completedStops: newCompleted });

    // Add points for completing stop (e.g. 10 points)
    addPoints(10);

    showToast(`¡Parada completada! +10 pts 🌟`);
    setLoading(false);
    setActiveStopModal(null);
    setMagicWord('');
    setPhotoPreview(null);
    window._tempStopFile = null;
  };

  const closeModal = () => {
    setActiveStopModal(null);
    setMagicWord('');
    setPhotoPreview(null);
  };

  // Nuevo estado gamificado
  const [selectedStop, setSelectedStop] = useState(null);

  if (sortedStops.length === 0) return null;

  const handleNodeClick = (stop, index) => {
    const isCompleted = state.completedStops.includes(stop.id);
    const isActive = (index === activeStopIndex);
    
    if (!isCompleted && !isActive) {
      showToast('Esta aventura aún es secreta 🔒');
      return;
    }
    
    // Abrir bottom sheet
    setSelectedStop({ ...stop, isCompleted, isActive });
  };

  return (
    <div className="page-container animate-slide-up" style={{ paddingBottom: '120px' }}>
      
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <h2 style={{ fontSize: '2rem', color: 'var(--text-main)' }}>El Mapa 🗺️</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1rem', fontWeight: 600 }}>Descubre la ruta de la ciudad</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', marginTop: '40px' }}>
        
        {/* La línea gruesa central del mapa */}
        <div style={{ position: 'absolute', top: '30px', bottom: '60px', left: '50%', transform: 'translateX(-50%)', width: '12px', background: 'var(--border-color)', zIndex: 0, borderRadius: '6px' }}></div>

        {sortedStops.map((stop, i) => {
          const isCompleted = state.completedStops.includes(stop.id);
          const isActive = (i === activeStopIndex);
          const isLocked = (!isCompleted && !isActive);

          // Diseño juguetón de los nodos (Zigzag)
          const isLeft = i % 2 === 0;
          const xOffset = isLeft ? '-40px' : '40px';
          
          let bgColor = 'var(--border-color)';
          let shadowColor = '#C5BBAF';
          let icon = <Lock size={28} color="#A79D96" />;

          if (isCompleted) {
            bgColor = 'var(--accent)';
            shadowColor = 'var(--accent-dark)';
            icon = <CheckCircle size={36} color="white" />;
          } else if (isActive) {
            bgColor = 'var(--primary)';
            shadowColor = 'var(--primary-dark)';
            icon = <span style={{ fontSize: '2rem' }}>💎</span>;
          }

          return (
            <div key={stop.id} style={{ transform: `translateX(${xOffset})`, position: 'relative', zIndex: 1, marginBottom: '50px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              
              {isActive && (
                <div style={{ background: 'white', color: 'var(--primary)', padding: '6px 14px', borderRadius: '14px', fontSize: '0.85rem', fontWeight: 800, border: '2px solid var(--border-color)', marginBottom: '10px', animation: 'bounceSlow 2s infinite', boxShadow: 'var(--shadow-sm)' }}>
                  ¡SIGUIENTE! 👇🏼
                </div>
              )}

              {/* Nodo Medallón Físico */}
              <div 
                onClick={() => handleNodeClick(stop, i)}
                style={{
                  width: '80px', height: '80px', borderRadius: '50%', background: bgColor,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  border: isLocked ? '4px solid #DFD5CD' : '4px solid rgba(255,255,255,0.2)',
                  boxShadow: `0 8px 0px ${shadowColor}`, cursor: 'pointer',
                  transform: 'translateY(0)', transition: 'transform 0.1s',
                }}
                onPointerDown={(e) => {
                  e.currentTarget.style.transform = 'translateY(6px)';
                  e.currentTarget.style.boxShadow = `0 2px 0px ${shadowColor}`;
                }}
                onPointerUp={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = `0 8px 0px ${shadowColor}`;
                }}
              >
                {icon}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Sheet Mágico Ocultando el Modal Pesado */}
      {selectedStop && (
        <>
          <div onClick={() => setSelectedStop(null)} style={{ position: 'fixed', top:0, left:0, right:0, bottom:0, background: 'rgba(55, 51, 48, 0.5)', zIndex: 150, animation: 'popIn 0.2s' }}></div>
          
          <div style={{
            position: 'fixed', bottom: 0, left: 0, right: 0, background: 'white', borderTop: '4px solid var(--border-color)',
            borderRadius: '40px 40px 0 0', padding: '30px 24px calc(24px + env(safe-area-inset-bottom))', zIndex: 200,
            animation: 'slideUpFade 0.3s cubic-bezier(0.175, 0.885, 0.32, 1) forwards', display: 'flex', flexDirection: 'column'
          }}>
            <div style={{ width: '50px', height: '6px', background: 'var(--border-color)', borderRadius: '3px', alignSelf: 'center', marginBottom: '20px' }}></div>
            
            <h2 style={{ fontSize: '1.8rem', color: 'var(--dark)', marginBottom: '10px' }}>{selectedStop.name}</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.5, marginBottom: '25px' }}>{selectedStop.desc}</p>

            {selectedStop.isCompleted && (
              <div style={{ background: 'var(--light)', padding: '16px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '15px', border: '2px solid var(--border-color)' }}>
                <CheckCircle size={32} color="var(--accent)" />
                <p style={{ fontWeight: 700, color: 'var(--dark)' }}>Lugar conquistado.</p>
              </div>
            )}

            {selectedStop.isActive && (
              <button 
                className="btn-primary" 
                onClick={() => {
                  setActiveStopModal(selectedStop);
                  setSelectedStop(null);
                }} 
                style={{ width: '100%', fontSize: '1.2rem', padding: '18px' }}
              >
                ¡Registrar Llegada! 📸
              </button>
            )}
          </div>
        </>
      )}

      {/* Modal Desbloqueo Físico (Input & Foto) */}
      {activeStopModal && (
        <>
          <div onClick={closeModal} style={{ position: 'fixed', top:0, left:0, right:0, bottom:0, background: 'rgba(55, 51, 48, 0.8)', zIndex: 250, backdropFilter: 'blur(3px)' }}></div>
          <div className="glass-panel" style={{
            position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '90%', maxWidth: '360px',
            background: 'white', padding: '30px 20px', zIndex: 300, animation: 'popIn 0.3s'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ color: 'var(--dark)' }}>Verificación</h2>
              <button onClick={closeModal} style={{ background: '#F2EBE5', border: 'none', width: '36px', height: '36px', borderRadius: '50%', fontSize: '1rem', cursor: 'pointer', fontWeight: 'bold' }}>✖</button>
            </div>

            <p style={{ marginBottom: '20px', fontSize: '1rem', color: 'var(--text-main)', fontWeight: 500 }}>
              Para asegurar nuestra llegada, introduce la <b>Palabra Mágica</b> y tómate una bonita foto.
            </p>

            <input
              type="text"
              placeholder="Escribe la palabra secreta..."
              value={magicWord}
              onChange={(e) => setMagicWord(e.target.value)}
              style={{ width: '100%', padding: '16px', borderRadius: '20px', border: '3px solid var(--border-color)', fontSize: '1.1rem', marginBottom: '20px', outline: 'none', background: '#FDF9F3', color: 'var(--dark)', fontWeight: 600 }}
            />

            <div
              onClick={() => fileInputRef.current.click()}
              style={{
                width: '100%', height: photoPreview ? '220px' : '120px', borderRadius: '20px',
                border: '3px dashed var(--primary)', background: photoPreview ? `url(${photoPreview}) center/cover` : '#FDF9F3',
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', marginBottom: '25px', transition: 'all 0.2s', boxShadow: photoPreview ? 'var(--shadow-md)' : 'none'
              }}
            >
              {!photoPreview && (
                <>
                  <Camera size={40} color="var(--primary)" style={{ marginBottom: '10px' }} />
                  <span style={{ color: 'var(--primary)', fontWeight: '700', fontSize: '1rem' }}>Tocar para la Foto</span>
                </>
              )}
            </div>
            <input type="file" accept="image/*" capture="environment" ref={fileInputRef} style={{ display: 'none' }} onChange={handleFileChange} />

            <button onClick={handleUnlock} disabled={loading} className="btn-primary" style={{ width: '100%' }}>
              {loading ? 'Subiendo...' : '¡Aprobar Parada! 🚀'}
            </button>
          </div>
        </>
      )}
    </div>
  );
}

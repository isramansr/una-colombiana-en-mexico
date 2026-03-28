import React, { useRef, useState } from 'react';
import { useGame } from '../context/GameContext';
import { saveMedia } from '../services/storage';

export default function Onboarding() {
  const { updateState } = useGame();
  const fileInputRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
      // Save original file blob for later
      window._tempProfileFile = file;
    }
  };

  const handleSaveProfile = async () => {
    if (!window._tempProfileFile) return;

    setLoading(true);
    const file = window._tempProfileFile;
    const key = `profile_${Date.now()}`;

    // Here we could add a compression step, but for the profile PIC we just keep it raw for quality
    await saveMedia(key, file);

    // Update global state
    updateState({ profilePhoto: key });

    setLoading(false);
  };

  return (
    <div className="page-container animate-slide-up" style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      minHeight: '100dvh', background: 'var(--primary)', color: 'white', padding: '15px'
    }}>
      <div className="glass-panel" style={{
        padding: '25px 15px', textAlign: 'center', background: 'rgba(255,255,255,0.1)',
        border: '1px solid rgba(255,255,255,0.2)', color: 'white', width: '100%'
      }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '10px', lineHeight: '1.2' }}>¡Bienvenida a México!<br /> 🇲🇽✨</h1>
        <p style={{ marginBottom: '15px', fontSize: '0.95rem', opacity: 0.9 }}>
          Para iniciar esta aventura y crear tu expediente de Viajera Extranjera, necesitamos tu mejor foto de perfil.
        </p>

        <div
          onClick={() => fileInputRef.current.click()}
          style={{
            width: '140px', height: '140px', margin: '0 auto 20px', borderRadius: '50%',
            background: preview ? `url(${preview}) center/cover` : 'rgba(255,255,255,0.2)',
            border: '4px dashed rgba(255,255,255,0.5)', display: 'flex', alignItems: 'center',
            justifyContent: 'center', cursor: 'pointer', overflow: 'hidden',
            boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
          }}
        >
          {!preview && <span style={{ fontSize: '2.5rem' }}>📸</span>}
        </div>

        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          style={{ display: 'none' }}
          onChange={handleFileChange}
        />

        {preview ? (
          <button
            onClick={handleSaveProfile}
            disabled={loading}
            style={{
              background: 'white', color: 'var(--primary)', padding: '12px 20px',
              borderRadius: '99px', fontSize: '1.1rem', fontWeight: 'bold',
              border: 'none', cursor: 'pointer', boxShadow: 'var(--shadow-md)',
              width: '100%', maxWidth: '250px'
            }}
          >
            {loading ? 'Guardando...' : '¡A empezar la magia! ✨'}
          </button>
        ) : (
          <button
            onClick={() => fileInputRef.current.click()}
            style={{
              background: 'rgba(255,255,255,0.2)', color: 'white', padding: '12px 20px',
              borderRadius: '99px', fontSize: '1.1rem', fontWeight: 'bold',
              border: '1px solid rgba(255,255,255,0.4)', cursor: 'pointer',
              width: '100%', maxWidth: '250px'
            }}
          >
            Tomar o subir foto
          </button>
        )}
      </div >
    </div >
  );
}

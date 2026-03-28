import React, { useRef, useState, useEffect } from 'react';
import { useGame } from '../../context/GameContext';
import { getRankByStops } from '../../components/layout/TopBar';
import { loadMedia } from '../../services/storage';
import html2canvas from 'html2canvas';

export default function Credential() {
  const { state } = useGame();
  const certRef = useRef(null);
  const [photoUrl, setPhotoUrl] = useState(null);
  const [loading, setLoading] = useState(true);

  const rank = getRankByStops(state.completedStops.length);
  const serial = `MX-COL-${Math.random().toString().substr(2, 8)}`;
  
  // Calculate dominant personality
  const traits = state.personality;
  const dominantTrait = Object.keys(traits).reduce((a, b) => traits[a] > traits[b] ? a : b);
  const traitMap = {
    atrevida: 'Atrevida 🔥', loquilla: 'Loquilla 🤪',
    bailadora: 'Bailadora 💃', curiosa: 'Curiosa 🌶️'
  };

  useEffect(() => {
    const fetchPhoto = async () => {
      if (state.profilePhoto) {
        const fileBlob = await loadMedia(state.profilePhoto);
        if (fileBlob) {
          setPhotoUrl(URL.createObjectURL(fileBlob));
        }
      }
      setLoading(false);
    };
    fetchPhoto();
  }, [state.profilePhoto]);

  const handleDownload = async () => {
    if (!certRef.current) return;
    
    // Scale up for better resolution
    const canvas = await html2canvas(certRef.current, { scale: 3, useCORS: true, 
      backgroundColor: null // transparent
    });
    const link = document.createElement('a');
    link.download = `Credencial_Mexicana_${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  if (loading) return <div>Cargando foto...</div>;

  return (
    <div className="page-container animate-slide-up" style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <h2 style={{fontSize: '1.8rem', marginBottom: '5px'}}>Tu Credencial 🪪</h2>
      <p style={{marginBottom: '20px', opacity: 0.8, textAlign: 'center'}}>Aquí tienes tu documento oficial descargable.</p>

      {/* Tarjeta Visual: Esta div es la que se imprime a PNG. Tamaño relativo standard 85x54mm */}
      <div 
        ref={certRef}
        style={{
          width: '340px', height: '215px', background: '#eefcf1', 
          borderRadius: '12px', overflow: 'hidden', position: 'relative',
          boxShadow: '0 10px 30px rgba(0,0,0,0.15)', border: '1px solid #ccc',
          fontFamily: "'Inter', sans-serif"
        }}
      >
        {/* Franja Bandera Mexico Izquierda */}
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: '12px', display: 'flex', flexDirection: 'column'}}>
          <div style={{flex: 1, background: '#006847'}}></div>
          <div style={{flex: 1, background: '#ffffff'}}></div>
          <div style={{flex: 1, background: '#ce1126'}}></div>
        </div>

        {/* Franja Bandera Colombia Derecha */}
        <div style={{position: 'absolute', right: 0, top: 0, bottom: 0, width: '12px', display: 'flex', flexDirection: 'column'}}>
          <div style={{flex: 2, background: '#fcd116'}}></div> {/* yellow is double */}
          <div style={{flex: 1, background: '#003893'}}></div>
          <div style={{flex: 1, background: '#ce1126'}}></div>
        </div>

        {/* Decoraciones de fondo */}
        <div style={{position: 'absolute', top: '-50px', right: '-50px', width: '150px', height: '150px', background: 'rgba(0, 104, 71, 0.05)', borderRadius: '50%'}}></div>
        <div style={{position: 'absolute', bottom: '-40px', left: '20px', width: '100px', height: '100px', background: 'rgba(206, 17, 38, 0.05)', borderRadius: '50%'}}></div>

        {/* Contenido Principal */}
        <div style={{padding: '12px 25px 12px 25px', display: 'flex', flexDirection: 'column', height: '100%'}}>
          
          <div style={{borderBottom: '2px solid #006847', paddingBottom: '4px', marginBottom: '8px', textAlign: 'center'}}>
            <h1 style={{fontSize: '10px', color: '#006847', margin: 0, textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 900}}>Credencial Oficial — Mexicana Viajera</h1>
            <p style={{fontSize: '7px', color: '#ce1126', margin: 0, letterSpacing: '1px'}}>Edición Especial Colombia × México</p>
          </div>

          <div style={{display: 'flex', gap: '12px', flex: 1}}>
            {/* Foto Profile */}
            <div style={{
              width: '70px', height: '90px', border: '2px solid #006847', borderRadius: '4px',
              background: photoUrl ? `url(${photoUrl}) center/cover` : '#ccc', flexShrink: 0
            }}></div>
            
            {/* Datos Personales */}
            <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: '4px', justifyContent: 'center'}}>
              <div>
                <span style={{fontSize: '6px', color: 'gray', textTransform: 'uppercase', display: 'block'}}>Nombre de Viajera</span>
                <span style={{fontSize: '11px', fontWeight: 800, color: '#222'}}>Tú ✨</span>
              </div>
              <div>
                <span style={{fontSize: '6px', color: 'gray', textTransform: 'uppercase', display: 'block'}}>Rango Inmigratorio</span>
                <span style={{fontSize: '10px', fontWeight: 700, color: '#006847'}}>{rank.title} {rank.emoji}</span>
              </div>
              <div>
                <span style={{fontSize: '6px', color: 'gray', textTransform: 'uppercase', display: 'block'}}>Personalidad Oficial</span>
                <span style={{fontSize: '9px', fontWeight: 600, color: '#333'}}>{traitMap[dominantTrait]}</span>
              </div>
              <div style={{display: 'flex', gap: '10px'}}>
                <div>
                  <span style={{fontSize: '6px', color: 'gray', textTransform: 'uppercase', display: 'block'}}>Pts</span>
                  <span style={{fontSize: '10px', fontWeight: 700}}>{state.points}</span>
                </div>
                <div>
                  <span style={{fontSize: '6px', color: 'gray', textTransform: 'uppercase', display: 'block'}}>Paradas</span>
                  <span style={{fontSize: '10px', fontWeight: 700}}>{state.completedStops.length}</span>
                </div>
              </div>
            </div>

            {/* Sello Circular Dorado */}
            <div style={{position: 'absolute', bottom: '10px', right: '25px', width: '50px', height: '50px', border: '2px solid #D4AF37', borderRadius: '50%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#D4AF37', background: 'rgba(212, 175, 55, 0.05)', transform: 'rotate(-15deg)'}}>
              <span style={{fontSize: '14px', marginBottom: '2px'}}>🦅</span>
              <span style={{fontSize: '4.5px', fontWeight: 'bold', textAlign: 'center', lineHeight: '5px'}}>VÁLIDO PARA<br/>SIEMPRE</span>
            </div>
          </div>

          <div style={{marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <span style={{fontSize: '7px', color: '#555', fontFamily: 'monospace'}}>{serial}</span>
            <span style={{fontSize: '7px', color: '#555'}}>Exp. {new Date().toLocaleDateString()}</span>
          </div>

        </div>
      </div>

      <button onClick={handleDownload} className="btn-primary" style={{marginTop: '30px', width: '100%'}}>
        Descargar mi Credencial 📥
      </button>
      
      <p style={{fontSize: '0.8rem', opacity: 0.6, marginTop: '15px'}}>Consérvala antes de que termine el día.</p>
    </div>
  );
}

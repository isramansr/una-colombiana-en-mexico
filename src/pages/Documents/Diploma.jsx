import React, { useRef, useState, useEffect } from 'react';
import { useGame } from '../../context/GameContext';
import { getRankByStops } from '../../components/layout/TopBar';
import html2canvas from 'html2canvas';

export default function Diploma() {
  const { state } = useGame();
  const dipRef = useRef(null);
  const [loading, setLoading] = useState(false);

  const rank = getRankByStops(state.completedStops.length);
  const dateStr = new Date().toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' });
  
  // Calculate top 3 traits
  const traits = state.personality;
  const sortedTraits = Object.entries(traits).sort((a,b) => b[1] - a[1]).slice(0, 3);
  const traitMap = {
    atrevida: 'Atrevida 🔥', loquilla: 'Loquilla 🤪',
    bailadora: 'Bailadora 💃', curiosa: 'Curiosa 🌶️'
  };

  const handleDownload = async () => {
    if (!dipRef.current) return;
    setLoading(true);
    const canvas = await html2canvas(dipRef.current, { scale: 3, useCORS: true, backgroundColor: null });
    const link = document.createElement('a');
    link.download = `Diploma_Mexicano_${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    setLoading(false);
  };

  return (
    <div className="page-container animate-slide-up" style={{display: 'flex', flexDirection: 'column', alignItems: 'center', paddingBottom: '100px'}}>
      <h2 style={{fontSize: '1.8rem', marginBottom: '5px'}}>Gran Final 📜</h2>
      <p style={{marginBottom: '20px', opacity: 0.8, textAlign: 'center'}}>Tu certificación oficial de mexicanización.</p>

      {/* Tarjeta Visual: Pergamino */}
      <div 
        ref={dipRef}
        style={{
          width: '600px', height: '800px', // Tamaño de alta resolución para exportar
          background: '#fdf7e3', // Color pergamino
          position: 'relative',
          padding: '40px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
          fontFamily: "'Times New Roman', serif",
          transform: 'scale(0.5)', // Escalamos para que quepa en la pantalla del móvil visualmente
          transformOrigin: 'top center',
          marginBottom: '-400px' // Compensar el height después del scale 0.5
        }}
      >
        {/* Doble borde dorado */}
        <div style={{position: 'absolute', top: '15px', bottom: '15px', left: '15px', right: '15px', border: '3px solid #bba14f', pointerEvents: 'none'}}></div>
        <div style={{position: 'absolute', top: '22px', bottom: '22px', left: '22px', right: '22px', border: '1px solid #bba14f', pointerEvents: 'none'}}></div>
        
        {/* Puntos en las esquinas */}
        <div style={{position: 'absolute', top: '12px', left: '12px', width: '12px', height: '12px', background: '#bba14f', borderRadius: '50%'}}></div>
        <div style={{position: 'absolute', top: '12px', right: '12px', width: '12px', height: '12px', background: '#bba14f', borderRadius: '50%'}}></div>
        <div style={{position: 'absolute', bottom: '12px', left: '12px', width: '12px', height: '12px', background: '#bba14f', borderRadius: '50%'}}></div>
        <div style={{position: 'absolute', bottom: '12px', right: '12px', width: '12px', height: '12px', background: '#bba14f', borderRadius: '50%'}}></div>

        {/* Encabezado e Iconos */}
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', zIndex: 10, position: 'relative'}}>
          <div style={{fontSize: '40px', fontWeight: 'bold'}}>🇲🇽</div>
          <div style={{textAlign: 'center', color: '#111'}}>
            <h3 style={{fontSize: '22px', margin: 0, fontWeight: 900, letterSpacing: '2px', fontFamily: "'Outfit', sans-serif"}}>EL GOBIERNO OFICIOSO DE LOS ESTADOS UNIDOS MEXICANOS</h3>
            <p style={{fontSize: '18px', margin: '5px 0 0 0', fontStyle: 'italic', color: '#444'}}>— en colaboración con la República de Colombia —</p>
          </div>
          <div style={{fontSize: '40px', fontWeight: 'bold'}}>🇨🇴</div>
        </div>

        <div style={{textAlign: 'center', margin: '40px 0'}}>
          <h1 style={{fontSize: '60px', color: '#bba14f', letterSpacing: '15px', margin: 0, fontWeight: 300, fontFamily: "'Outfit', sans-serif"}}>DIPLOMA</h1>
          <p style={{fontSize: '20px', margin: '20px 0 0 0'}}>Otorga el presente merecido título a:</p>
        </div>

        <div style={{textAlign: 'center', margin: '30px 0'}}>
          {/* El nombre lo pasamos de forma directa o usamos "La Viajera" */}
          <h2 style={{fontSize: '55px', fontStyle: 'italic', margin: 0, color: '#006847', borderBottom: '2px solid #ccc', display: 'inline-block', padding: '0 40px'}}>La Viajera Favorita</h2>
        </div>

        <div style={{textAlign: 'center', margin: '40px 40px', lineHeight: '1.6', fontSize: '22px', color: '#333'}}>
          <p>
            Por haber completado valientemente <strong>{state.completedStops.length}</strong> paradas oficiales 
            y <strong>{state.completedMissions.length}</strong> misiones de inmersión cultural, 
            sobreviviendo al picante y al caos de la ciudad, alcanzando el envidiable rango de:
          </p>
          
          <div style={{margin: '30px 0'}}>
            <h3 style={{fontSize: '32px', color: '#ce1126', textTransform: 'uppercase'}}>{rank.title} {rank.emoji}</h3>
          </div>

          <p>Demostrando en su estadía un perfil dominante compuesto por las siguientes características honorables:</p>
          <div style={{display: 'flex', justifyContent: 'center', gap: '30px', margin: '20px 0', fontSize: '24px', fontWeight: 'bold'}}>
            {sortedTraits.map(t => <span key={t[0]}>{traitMap[t[0]]}</span>)}
          </div>
        </div>

        {/* Firmas y sellos finales */}
        <div style={{position: 'absolute', bottom: '50px', left: '60px', right: '60px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end'}}>
          
          {/* Sello */}
          <div style={{width: '120px', height: '120px', border: '4px double #bba14f', borderRadius: '50%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#ce1126', transform: 'rotate(-5deg)'}}>
            <span style={{fontSize: '45px', marginBottom: '5px'}}>🌮</span>
            <span style={{fontSize: '12px', fontWeight: 'bold', fontFamily: "'Outfit', sans-serif", letterSpacing: '1px'}}>SELLO OFICIAL</span>
          </div>

          {/* Firmas */}
          <div style={{display: 'flex', flexDirection: 'column', gap: '40px', flex: 1, paddingLeft: '40px'}}>
            <div style={{display: 'flex', justifyContent: 'space-between'}}>
              <div style={{textAlign: 'center', width: '180px'}}>
                <div style={{borderBottom: '1px solid black', height: '40px', marginBottom: '5px'}}></div>
                <div style={{fontSize: '16px', fontWeight: 'bold'}}>El Taquero</div>
              </div>
              <div style={{textAlign: 'center', width: '180px'}}>
                <div style={{borderBottom: '1px solid black', height: '40px', marginBottom: '5px'}}></div>
                <div style={{fontSize: '16px', fontWeight: 'bold'}}>La Sra. de los Chiles</div>
              </div>
            </div>
            <div style={{display: 'flex', justifyContent: 'center'}}>
              <div style={{textAlign: 'center', width: '220px'}}>
                <div style={{borderBottom: '1px solid black', height: '40px', marginBottom: '5px'}}></div>
                <div style={{fontSize: '16px', fontWeight: 'bold'}}>El Mariachi</div>
              </div>
            </div>
          </div>
          
        </div>
        
        <div style={{position: 'absolute', bottom: '30px', width: '100%', left: 0, textAlign: 'center', fontSize: '18px', color: '#666'}}>
          Expedido en la Ciudad de México el {dateStr}
        </div>

      </div>

      <button onClick={handleDownload} disabled={loading} className="btn-primary" style={{marginTop: '20px', width: '100%'}}>
        {loading ? 'Generando...' : 'Descargar Diploma 🏅'}
      </button>

    </div>
  );
}

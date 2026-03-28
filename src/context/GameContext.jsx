import React, { createContext, useContext, useState, useEffect } from 'react';
import { loadGameState, saveGameState } from '../services/storage';

const GameContext = createContext();

const initialState = {
  // Operator configurations
  startDate: null, // Fecha de inicio de la app
  operatorSettings: {
    rouletteThreshold: 50,
  },
  
  // Game State
  profilePhoto: null, // Key de la foto
  completedStops: [],
  currentDay: 1,
  
  // Points & Personalities
  points: 0,
  spinsAvailable: 0,
  personality: {
    atrevida: 0,
    loquilla: 0,
    bailadora: 0,
    curiosa: 0
  },
  
  // Missions
  completedMissions: [],
  
  // Ranks
  currentRank: 0,
  
  // Data definitions (Stops, Missions, Prizes)
  stops: [
    { id: 's1', day: 1, order: 1, name: 'Llegada T1', desc: 'Aterrizaje y primera impresión', word: 'taco', active: true, completed: false },
    { id: 's2', day: 1, order: 2, name: 'El Zócalo', desc: 'Centro histórico, caminar y ver Catedral', word: 'centro', active: false, completed: false },
    { id: 's3', day: 1, order: 3, name: 'Tacos al Pastor', desc: 'Prueba la piña en los tacos por primera vez', word: 'pastor', active: false, completed: false },
  ],
  missions: [
    { id: 'm1', text: 'Tomarse guaro / tequila con un extraño', pts: 15, cur: 0, bai: 0, atr: 3, loq: 2, emo: '🔥' },
    { id: 'm2', text: 'Gritar "¡Viva México Cabrones!" en público', pts: 10, cur: 0, bai: 0, atr: 2, loq: 3, emo: '🤪' },
    { id: 'm3', text: 'Probar chile y no llorar', pts: 20, cur: 3, bai: 0, atr: 1, loq: 0, emo: '🌶️' },
    { id: 'm4', text: 'Soltar un paso de salsa en la calle', pts: 10, cur: 0, bai: 3, atr: 0, loq: 1, emo: '💃' },
  ],
  prizes: [
    { id: 'p1', label: 'Beso gratis 😘' },
    { id: 'p2', label: 'Israel carga tus bolsas 👜' },
  ],
  riggedPrize: null,
};

export const GameProvider = ({ children }) => {
  const [state, setState] = useState(initialState);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      const savedState = await loadGameState();
      if (savedState) {
        setState((prev) => ({ ...prev, ...savedState }));
      }
      setLoading(false);
    };
    init();
  }, []);

  // Whenever state changes, persist it (debounced or directly since it's fast)
  useEffect(() => {
    if (!loading) {
      saveGameState(state);
    }
  }, [state, loading]);

  const updateState = (updates) => {
    setState((prev) => ({ ...prev, ...updates }));
  };

  const addPoints = (amount) => {
    setState((prev) => {
      const newPoints = prev.points + amount;
      const spins = Math.floor(newPoints / prev.operatorSettings.rouletteThreshold);
      const extraSpins = spins - Math.floor(prev.points / prev.operatorSettings.rouletteThreshold);
      
      return {
        ...prev,
        points: newPoints,
        spinsAvailable: prev.spinsAvailable + extraSpins
      };
    });
  };

  const completeMission = (missionId) => {
    setState((prev) => {
      if (prev.completedMissions.includes(missionId)) return prev;
      
      const mission = prev.missions.find(m => m.id === missionId);
      if (!mission) return prev;

      const newPoints = prev.points + mission.pts;
      const spins = Math.floor(newPoints / prev.operatorSettings.rouletteThreshold);
      const extraSpins = spins - Math.floor(prev.points / prev.operatorSettings.rouletteThreshold);

      return {
        ...prev,
        completedMissions: [...prev.completedMissions, missionId],
        points: newPoints,
        spinsAvailable: prev.spinsAvailable + extraSpins,
        personality: {
          atrevida: prev.personality.atrevida + (mission.atr || 0),
          loquilla: prev.personality.loquilla + (mission.loq || 0),
          bailadora: prev.personality.bailadora + (mission.bai || 0),
          curiosa: prev.personality.curiosa + (mission.cur || 0),
        }
      };
    });
  };

  if (loading) return <div className="loading-screen">Cargando la magia...</div>;

  return (
    <GameContext.Provider value={{ state, updateState, addPoints, completeMission, setState }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => useContext(GameContext);

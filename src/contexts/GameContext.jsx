// import React, { createContext, useState, useContext } from 'react';

// const GameContext = createContext();

// export const useGame = () => useContext(GameContext);

// export const GameProvider = ({ children }) => {
//   const [roomCode, setRoomCode] = useState(null);
//   const [playerId, setPlayerId] = useState(null);
//   const [playerName, setPlayerName] = useState(null);
//   const [isHost, setIsHost] = useState(false);
//   const [players, setPlayers] = useState([]);
//   const [gameStatus, setGameStatus] = useState('WAITING'); // WAITING, RUNNING, FINISHED
//   const [currentRound, setCurrentRound] = useState(1);

//   const value = {
//     roomCode,
//     setRoomCode,
//     playerId,
//     setPlayerId,
//     playerName,
//     setPlayerName,
//     isHost,
//     setIsHost,
//     players,
//     setPlayers,
//     gameStatus,
//     setGameStatus,
//     currentRound,
//     setCurrentRound,
//   };

//   return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
// };

import React, { createContext, useState, useContext, useEffect } from 'react';

const GameContext = createContext();

export const useGame = () => useContext(GameContext);

export const GameProvider = ({ children }) => {
  // 1. Initialize state from localStorage (survives page refreshes)
  const [roomCode, setRoomCode] = useState(() => localStorage.getItem('room_code') || null);
  
  const [playerId, setPlayerId] = useState(() => {
    const storedId = localStorage.getItem('player_id');
    return storedId ? Number(storedId) : null;
  });
  
  const [playerName, setPlayerName] = useState(() => localStorage.getItem('player_name') || null);
  
  const [isHost, setIsHost] = useState(() => localStorage.getItem('is_host') === 'true');
  
  const [players, setPlayers] = useState(() => {
    const storedPlayers = localStorage.getItem('players');
    return storedPlayers ? JSON.parse(storedPlayers) : [];
  });
  
  const [gameStatus, setGameStatus] = useState(() => localStorage.getItem('game_status') || 'WAITING');
  
  const [currentRound, setCurrentRound] = useState(() => {
    const storedRound = localStorage.getItem('current_round');
    return storedRound ? Number(storedRound) : 1;
  });

  // 2. Automatically sync state to localStorage whenever it changes
  useEffect(() => {
    if (roomCode) localStorage.setItem('room_code', roomCode);
    else localStorage.removeItem('room_code');

    if (playerId) localStorage.setItem('player_id', playerId.toString());
    else localStorage.removeItem('player_id');

    if (playerName) localStorage.setItem('player_name', playerName);
    else localStorage.removeItem('player_name');

    localStorage.setItem('is_host', isHost);
    localStorage.setItem('players', JSON.stringify(players));
    localStorage.setItem('game_status', gameStatus);
    localStorage.setItem('current_round', currentRound.toString());
  }, [roomCode, playerId, playerName, isHost, players, gameStatus, currentRound]);

  // 3. Helper function to completely clear the session
  const clearGameState = () => {
    // Reset React State
    setRoomCode(null);
    setPlayerId(null);
    setPlayerName(null);
    setIsHost(false);
    setPlayers([]);
    setGameStatus('WAITING');
    setCurrentRound(1);
    
    // Clear Local Storage items specific to the game
    localStorage.removeItem('room_code');
    localStorage.removeItem('player_id');
    localStorage.removeItem('player_name');
    localStorage.removeItem('is_host');
    localStorage.removeItem('players');
    localStorage.removeItem('game_status');
    localStorage.removeItem('current_round');
  };

  const value = {
    roomCode,
    setRoomCode,
    playerId,
    setPlayerId,
    playerName,
    setPlayerName,
    isHost,
    setIsHost,
    players,
    setPlayers,
    gameStatus,
    setGameStatus,
    currentRound,
    setCurrentRound,
    clearGameState, // Don't forget to pass this down!
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};
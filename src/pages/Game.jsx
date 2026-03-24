import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useGame } from '../contexts/GameContext';
import api from '../api/axios';
import Lobby from '../components/Lobby';
import GamePlay from '../components/GamePlay';
import Instructions from '../components/Instructions';

const Game = () => {
  const { roomCode } = useParams();
  const [loading, setLoading] = useState(true);
  const { gameStatus, setGameStatus, setPlayers } = useGame();

  useEffect(() => {
    checkGameState();
  }, [roomCode]);

  const checkGameState = async () => {
    try {
      const response = await api.get(`/api/room/${roomCode}/`);
      setPlayers(response.data.players);
      setGameStatus(response.data.status);
    } catch (error) {
      console.error('Failed to fetch game state:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="text-xl text-gray-600 mb-4">Loading game...</div>
          <div className="loading-spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <Instructions />
      <div className="container mx-auto px-4">
        {gameStatus === "WAITING" ? (
          <Lobby roomCode={roomCode} />
        ) : (
          <GamePlay roomCode={roomCode} />
        )}
      </div>
    </div>
  );
};

export default Game;
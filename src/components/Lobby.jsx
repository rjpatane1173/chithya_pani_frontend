import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { useGame } from '../contexts/GameContext';
import { useNavigate } from 'react-router-dom';
import './Lobby.css';

const Lobby = ({ roomCode }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [roomData, setRoomData] = useState(null);
  const [shareText, setShareText] = useState('🔗 Share Invite');

  const { playerId, isHost, players, setPlayers, setGameStatus } = useGame();
  const navigate = useNavigate();

  const fetchRoomState = async () => {
    try {
      const { data } = await api.get(`/api/room/${roomCode}/`);
      setRoomData(data);
      setPlayers(data.players);

      if (data.status === "RUNNING") {
        setGameStatus("RUNNING");
        navigate(`/game/${roomCode}`);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchRoomState();
    const interval = setInterval(fetchRoomState, 2000);
    return () => clearInterval(interval);
  }, [roomCode]);

  const startGame = async () => {
    setLoading(true);
    setError('');

    try {
      await api.post('/api/start-game/', {
        room_code: roomCode,
        player_id: playerId
      });

      setGameStatus("RUNNING");
      navigate(`/game/${roomCode}`);

    } catch (err) {
      const msg = err.response?.data?.error || 'Failed to start game';
      setError(msg);

      if (msg.includes("already started")) {
        setGameStatus("RUNNING");
        navigate(`/game/${roomCode}`);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleShare = async () => {
    const inviteUrl = `${window.location.origin}/?code=${roomCode}`;
    const textToShare = `Join my game room using code: ${roomCode}\n${inviteUrl}`;

    const showCopiedSuccess = () => {
      setShareText('✅ Copied!');
      setTimeout(() => setShareText('🔗 Share Invite'), 2000);
    };

    try {
      if (navigator.share && window.isSecureContext) {
        await navigator.share({
          title: 'Join my Game!',
          text: `Join my game room using code: ${roomCode}`,
          url: inviteUrl
        });
      } else if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(textToShare);
        showCopiedSuccess();
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = textToShare;
        textArea.style.position = "absolute";
        textArea.style.left = "-999999px";
        document.body.appendChild(textArea);
        textArea.select();
        try {
          document.execCommand('copy');
          showCopiedSuccess();
        } catch (err) {
          console.error("Fallback copy failed", err);
          alert("Copy failed. Here is your code: " + roomCode);
        } finally {
          textArea.remove();
        }
      }
    } catch (err) {
      console.error('Error sharing:', err);
    }
  };

  const maxPlayers = roomData?.number_of_players || 4;
  const currentPlayers = players.length;

  return (
    <div className="lobby-container">
      <div className="lobby-background-effect">
        <div className="lobby-blob-1"></div>
        <div className="lobby-blob-2"></div>
      </div>

      <div className="lobby-content">
        <div className="lobby-header">
          <h1 className="lobby-title">Chithya-Pani</h1>
          
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
            <div className="lobby-room-code">{roomCode}</div>
            <button 
              onClick={handleShare}
              style={{
                backgroundColor: '#4f46e5', color: 'white', padding: '8px 16px', border: 'none', 
                borderRadius: '20px', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
              }}
            >
              {shareText}
            </button>
          </div>
        </div>

        <div className="lobby-main-card">
          <div className="lobby-header-bar">
            <div className="lobby-player-count">
              <div className="lobby-player-count-label">PLAYERS</div>
              <div className="lobby-player-count-value">
                {currentPlayers}
                <span className="lobby-player-count-fraction">/ {maxPlayers}</span>
              </div>
            </div>
            <div className="lobby-status-icon">
              {currentPlayers === maxPlayers ? '✅' : '⏳'}
            </div>
          </div>

          <div className="lobby-content-body">
            <div className="lobby-section-title">👥 Players in Room</div>
            
            <div className="lobby-players-list">
              {players.map((player, idx) => (
                <div key={player.id} className="lobby-player-item">
                  <div className="lobby-player-avatar">{idx + 1}</div>
                  <div className="lobby-player-info">
                    {/* ID REMOVED HERE, font size bumped slightly for name */}
                    <div className="lobby-player-name" style={{ fontSize: '1.1rem', fontWeight: '600' }}>
                      {player.name}
                    </div>
                  </div>
                  <div className="lobby-player-badges">
                    {player.is_host && <div className="lobby-badge lobby-badge-host">👑 HOST</div>}
                    {player.id === playerId && <div className="lobby-badge lobby-badge-you">🎯 YOU</div>}
                  </div>
                </div>
              ))}
            </div>

            <div className="lobby-settings-box">
              <div className="lobby-settings-title">⚙️ Room Settings</div>
              <div className="lobby-settings-grid">
                <div className="lobby-setting-item">
                  <div className="lobby-setting-label">Target</div>
                  <div className="lobby-setting-value">{roomData?.target_score || '-'}</div>
                </div>
                <div className="lobby-setting-item">
                  <div className="lobby-setting-label">Players</div>
                  <div className="lobby-setting-value">{maxPlayers}</div>
                </div>
                <div className="lobby-setting-item">
                  <div className="lobby-setting-label">Status</div>
                  <div className="lobby-setting-value">{roomData?.status || 'WAITING'}</div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="lobby-actions" style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {error && <div className="lobby-error" style={{ color: '#ef4444', textAlign: 'center', fontWeight: 'bold' }}>⚠️ {error}</div>}
              
              {isHost ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%' }}>
                  <button
                    onClick={startGame}
                    disabled={loading || currentPlayers < maxPlayers}
                    className="lobby-start-button"
                    style={{
                      width: '100%',
                      padding: '16px',
                      borderRadius: '12px',
                      fontWeight: 'bold',
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                      opacity: (loading || currentPlayers < maxPlayers) ? 0.5 : 1,
                      cursor: (loading || currentPlayers < maxPlayers) ? 'not-allowed' : 'pointer'
                    }}
                  >
                    {loading ? "Starting..." : "Start Game"}
                  </button>
                  
                  {currentPlayers < maxPlayers && (
                    <div className="lobby-waiting-message" style={{ color: '#fbbf24', textAlign: 'center', fontSize: '0.95rem', fontWeight: '600' }}>
                      ⏳ Waiting for {maxPlayers - currentPlayers} player(s)...
                    </div>
                  )}
                </div>
              ) : (
                <div className="lobby-waiting-container" style={{ textAlign: 'center', padding: '16px', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '12px' }}>
                  <div className="lobby-waiting-icon" style={{ fontSize: '24px', marginBottom: '8px' }}>⏳</div>
                  <div className="lobby-waiting-title" style={{ fontWeight: 'bold', color: '#fff' }}>Waiting for Host</div>
                  <div className="lobby-waiting-text" style={{ color: '#9ca3af', fontSize: '0.9rem' }}>Host will start the game</div>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* Footer - Moved cleanly outside the card with proper spacing */}
        <div className="lobby-footer" style={{ 
          marginTop: '32px', 
          marginBottom: '20px',
          textAlign: 'center', 
          color: '#9ca3af', 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '8px',
          fontSize: '0.9rem'
        }}>
          <div>💡 Make sure all players have joined</div>
          <div className="lobby-footer">
        <p style={{ margin: 0, fontSize: '0.85rem', color: '#a0aec0' }}>
          Created by{' '}
          <a 
            href="https://www.linkedin.com/in/rjpatane1173" 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ color: '#818cf8', textDecoration: 'none', fontWeight: 'bold' }}
          >
            R J Patane
          </a>
        </p>
      </div>
        </div>

      </div>
    </div>
  );
};

export default Lobby;
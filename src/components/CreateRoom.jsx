import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useGame } from '../contexts/GameContext';
import './CreateRoom.css';

const CreateRoom = () => {
  const [formData, setFormData] = useState({
    name: '',
    number_of_players: 4, // Hardcoded to 4 for beta
    target_score: 10000
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const navigate = useNavigate();
  const { setRoomCode, setPlayerId, setPlayerName, setIsHost } = useGame();

  const updateField = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      setError("Name is required");
      return;
    }

    setLoading(true);
    setError('');

    try {
      const { data } = await api.post('/api/create-room/', formData);

      setRoomCode(data.room_code);
      setPlayerId(data.player_id);
      setPlayerName(formData.name);
      setIsHost(true);

      navigate(`/game/${data.room_code}`);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create room');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Create Game Room</h2>

        <form onSubmit={handleSubmit}>

          {/* Name */}
          <div className="form-group">
            <label>Player Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => updateField('name', e.target.value)}
              placeholder="Enter your name"
            />
          </div>

          {/* Players (Restricted to 4 for Beta) */}
          <div className="form-group">
            <label>Number of Players</label>
            <div className="button-group" style={{ justifyContent: 'center' }}>
              <button
                type="button"
                className="btn active"
                style={{ cursor: 'default', opacity: 1 }}
              >
                4
              </button>
            </div>
            <p style={{ 
              fontSize: '0.85rem', 
              color: '#fbbf24', 
              textAlign: 'center', 
              marginTop: '8px',
              fontStyle: 'italic'
            }}>
              ⚠️ This is a beta version. Player count is currently restricted to 4.
            </p>
          </div>

          {/* Target */}
          <div className="form-group">
            <label>Target Score</label>
            <div className="button-group">
              {[5000, 10000, 20000].map(score => (
                <button
                  key={score}
                  type="button"
                  className={
                    formData.target_score === score
                      ? "btn active"
                      : "btn"
                  }
                  onClick={() => updateField('target_score', score)}
                >
                  {score}
                </button>
              ))}
            </div>
          </div>

          {/* Error */}
          {error && <div className="error">{error}</div>}

          {/* Submit */}
          <button className="submit-btn" disabled={loading}>
            {loading ? "Creating..." : "Start Game"}
          </button>

        </form>
      </div>
    </div>
  );
};

export default CreateRoom;
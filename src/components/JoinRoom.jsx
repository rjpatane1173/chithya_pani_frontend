// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import api from '../api/axios';
// import { useGame } from '../contexts/GameContext';
// import './JoinRoom.css';

// const JoinRoom = () => {
//   const [formData, setFormData] = useState({
//     name: '',
//     room_code: ''
//   });

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   const navigate = useNavigate();
//   const { setRoomCode, setPlayerId, setPlayerName, setIsHost } = useGame();

//   const updateField = (key, value) => {
//     setFormData(prev => ({ ...prev, [key]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!formData.name.trim() || !formData.room_code.trim()) {
//       setError("All fields are required");
//       return;
//     }

//     setLoading(true);
//     setError('');

//     try {
//       const { data } = await api.post('/api/join-room/', formData);

//       setRoomCode(formData.room_code);
//       setPlayerId(data.player_id);
//       setPlayerName(formData.name);
//       setIsHost(false);

//       navigate(`/game/${formData.room_code}`);
//     } catch (err) {
//       setError(err.response?.data?.error || 'Failed to join room');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="container">
//       <div className="card">

//         <h2>Join Game Room</h2>

//         <form onSubmit={handleSubmit}>

//           {/* Room Code */}
//           <div className="form-group">
//             <label>Room Code</label>
//             <input
//               type="text"
//               value={formData.room_code}
//               onChange={(e) =>
//                 updateField('room_code', e.target.value.toUpperCase())
//               }
//               placeholder="ENTER CODE"
//               maxLength="5"
//               className="room-code-input"
//             />
//             <small>Ask host for the room code</small>
//           </div>

//           {/* Name */}
//           <div className="form-group">
//             <label>Player Name</label>
//             <input
//               type="text"
//               value={formData.name}
//               onChange={(e) => updateField('name', e.target.value)}
//               placeholder="Enter your name"
//             />
//           </div>

//           {/* Preview (modern touch)
//           <div className="preview">
//             <p>
//               Joining Room: <strong>{formData.room_code || "-----"}</strong>
//             </p>
//           </div> */}

//           {/* Error */}
//           {error && <div className="error">{error}</div>}

//           {/* Submit */}
//           <button className="submit-btn join" disabled={loading}>
//             {loading ? "Joining..." : "Join Game"}
//           </button>

//         </form>
//       </div>
//     </div>
//   );
// };

// export default JoinRoom;
import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import api from '../api/axios';
import { useGame } from '../contexts/GameContext';
import './JoinRoom.css';

const JoinRoom = () => {
  const [formData, setFormData] = useState({
    name: '',
    room_code: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { setRoomCode, setPlayerId, setPlayerName, setIsHost } = useGame();

  // NEW: Prefill the room code if it exists in the URL
  useEffect(() => {
    const codeFromUrl = searchParams.get('code');
    if (codeFromUrl) {
      setFormData(prev => ({ ...prev, room_code: codeFromUrl.toUpperCase() }));
    }
  }, [searchParams]);

  const updateField = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.room_code.trim()) {
      setError("All fields are required");
      return;
    }

    setLoading(true);
    setError('');

    try {
      const { data } = await api.post('/api/join-room/', formData);
      setRoomCode(formData.room_code);
      setPlayerId(data.player_id);
      setPlayerName(formData.name);
      setIsHost(false);

      navigate(`/game/${formData.room_code}`);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to join room');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Join Game Room</h2>
        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Room Code</label>
            <input
              type="text"
              value={formData.room_code}
              onChange={(e) => updateField('room_code', e.target.value.toUpperCase())}
              placeholder="ENTER CODE"
              maxLength="5"
              className="room-code-input"
            />
            <small>Ask host for the room code</small>
          </div>

          <div className="form-group">
            <label>Player Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => updateField('name', e.target.value)}
              placeholder="Enter your name"
              autoFocus={!!formData.room_code} // Focus the name input automatically if code is pre-filled!
            />
          </div>

          {error && <div className="error">{error}</div>}

          <button className="submit-btn join" disabled={loading}>
            {loading ? "Joining..." : "Join Game"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default JoinRoom;
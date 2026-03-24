import React, { useEffect } from 'react';
import './ScoreCard.css';

const ScoreCard = ({ players, scores, currentRound, policeList, finalTarget, suspects }) => {
  // Get police IDs for quick lookup
  const policeIds = new Set(policeList.map(p => p.id));

  // Get suspected player IDs
  const suspectedIds = new Set(suspects.map(s => s.target_id));

  // Add useEffect to log when scores change
  useEffect(() => {
    console.log('ScoreCard received scores:', scores);
    console.log('ScoreCard received players:', players);
  }, [scores, players]);

  return (
    <div className="score-card">
      <div className="score-header">
        <h3>Round {currentRound}</h3>
        {/* <div className="police-badge-mini">
          👮 {policeList.length} Police
        </div> */}
        {/* {suspects.length > 0 && (
          <div className="suspect-badge-mini mt-2">
            🚨 {suspects.length} Suspect{suspects.length !== 1 ? 's' : ''}
          </div>
        )} */}
      </div>

      <div className="players-list">
        {players.map((player) => (
          <div 
            key={player.id} 
            className={`player-score-item 
              ${policeIds.has(player.id) ? 'is-police' : ''} 
              ${finalTarget === player.id ? 'is-final-target' : ''}
              ${suspectedIds.has(player.id) ? 'is-suspected' : ''}`}
          >
            <div className="player-info">
              <span className="player-name">
                {player.name}
              </span>
              {policeIds.has(player.id) && (
                <span className="police-tag">👮</span>
              )}
              {suspectedIds.has(player.id) && (
                <span className="suspect-tag">🚨</span>
              )}
              {finalTarget === player.id && (
                <span className="final-target-tag">🎯</span>
              )}
            </div>
            <div className="player-score">
              <span className="score-value">{scores[player.id] || 0}</span>
            </div>
          </div>
        ))}
      </div>

      {finalTarget && (
        <div className="final-target-indicator">
          🎯 Final Target: {players.find(p => p.id === finalTarget)?.name}
        </div>
      )}
    </div>
  );
};

export default ScoreCard;
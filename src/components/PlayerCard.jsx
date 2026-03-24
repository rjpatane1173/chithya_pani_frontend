import React from 'react';
import './PlayerCard.css';

const PlayerCard = ({ 
  player, 
  isSelectable = false, 
  isSelected = false, 
  isFinalTarget = false,
  isSuspected = false,
  isMarkedByMe = false,
  isSelf = false,
  isKnownPolice = false, // <--- Added this prop
  onSelect 
}) => {
  
  const getCardClass = () => {
    let classes = 'player-card';
    if (isSelf) classes += ' self-card';
    if (isSuspected && !isFinalTarget) classes += ' suspected';
    if (isSelected) classes += ' selected';
    if (isFinalTarget) classes += ' final-target';
    if (isMarkedByMe && !isFinalTarget) classes += ' marked-by-me';
    if (isSelectable && !isSelf && !isFinalTarget) classes += ' selectable';
    return classes;
  };

  return (
    <div 
      className={getCardClass()}
      onClick={() => {
        if (isSelectable && !isSelf && !isFinalTarget && onSelect) {
          onSelect();
        }
      }}
    >
      
      <div className="player-details">
        {/* Updated Name Container to hold the badge */}
        <div className="player-name" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          {player.name}
          {isKnownPolice && (
            <span className="police-blink-badge" title="Police Officer">
              👮
            </span>
          )}
        </div>
        
        {!isSelf && (
          <div className="player-status">
            {isFinalTarget && (
              <span className="final-target-badge">🎯 FINAL TARGET</span>
            )}
            {isSuspected && !isFinalTarget && (
              <span className="suspected-badge">
                {isMarkedByMe ? '🔴 YOU MARKED' : '🚨 SUSPECT'}
              </span>
            )}
          </div>
        )}

        {/* Show if you are suspected (for self view) */}
        {isSelf && isSuspected && (
          <div className="player-status">
            <span className="suspected-badge">🚨 YOU ARE SUSPECTED</span>
          </div>
        )}
      </div>

      {isFinalTarget && (
        <div className="final-target-overlay">
          <span className="target-icon">🎯</span>
        </div>
      )}

      {isSelected && !isFinalTarget && (
        <div className="selected-indicator">
          ✓ SELECTED
        </div>
      )}

      {isMarkedByMe && !isFinalTarget && !isSelected && (
        <div className="marked-by-me-indicator">
          👆
        </div>
      )}
    </div>
  );
};

export default PlayerCard;
import React, { useState, useEffect } from 'react';
import './PoliceReveal.css';

const PoliceReveal = ({ police, compact = false }) => {
  const [showAlert, setShowAlert] = useState(true);

  useEffect(() => {
    // Blink the alert for 3 seconds then stabilize
    const timer = setTimeout(() => {
      setShowAlert(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  if (compact) {
    // Compact version for sidebar or small display
    return (
      <div className={`police-compact ${showAlert ? 'blinking' : ''}`}>
        <div className="police-compact-header">
          <span className="police-icon">👮</span>
          <span className="police-count">{police.length} Police Officer{police.length !== 1 ? 's' : ''}</span>
        </div>
        
        {showAlert && (
          <div className="police-alert-badge">
            🚨 ALERT! 🚨
          </div>
        )}
        
        <div className="police-compact-list">
          {police.map((officer, index) => (
            <div key={index} className="police-chip">
              <span className="chip-icon">👮</span>
              <span className="chip-name">{officer.name}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Original full version (keep for backward compatibility)
  return (
    <div className={`police-container ${showAlert ? 'blinking' : ''}`}>
      <h2 className="police-title">
        {showAlert ? '🚨 POLICE ALERT! 🚨' : '👮 Police Officers'}
      </h2>
      
      <div className="police-list">
        {police.map((officer, index) => (
          <div key={index} className="police-card">
            <div className="police-badge">👮</div>
            <div className="police-name">{officer.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PoliceReveal;
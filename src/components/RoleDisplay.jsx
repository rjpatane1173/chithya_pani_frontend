import React, { useState, useEffect } from 'react';
import './RoleDisplay.css';

const RoleDisplay = ({ role, autoHide = false }) => {
  const [show, setShow] = useState(true);
  const [timeLeft, setTimeLeft] = useState(5); // Dynamic 5-second timer

  // Handle countdown and auto-hide
  useEffect(() => {
    if (!show) return;

    if (timeLeft > 0) {
      const timerId = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
      return () => clearTimeout(timerId);
    } else if (autoHide && timeLeft === 0) {
      setShow(false);
    }
  }, [timeLeft, autoHide, show]);

  if (!role || !show) return null;

  const getRoleStyle = () => {
    // Standardize to uppercase to avoid case-sensitivity bugs
    const roleName = (role.role || '').toUpperCase();

    switch(roleName) {
      case 'POLICE':
        return {
          container: 'role-container police',
          icon: '👮',
          gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
        };
      case 'THIEF':
        return {
          container: 'role-container thief',
          icon: '🦹',
          gradient: 'linear-gradient(135deg, #ff416c 0%, #ff4b2b 100%)'
        };
      case 'KING':
        return {
          container: 'role-container king',
          icon: '🤴',
          gradient: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)'
        };
      case 'QUEEN':
        return {
          container: 'role-container queen',
          icon: '👸',
          gradient: 'linear-gradient(135deg, #c471ed 0%, #f64f59 100%)'
        };
      default:
        return {
          container: 'role-container default-role',
          icon: '🎭',
          gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
        };
    }
  };

  const style = getRoleStyle();

  return (
    <div className={style.container} style={{ background: style.gradient }}>
      <div className="role-icon">{style.icon}</div>
      <h2 className="role-title">Your Role</h2>
      <div className="role-name">{role.role?.toUpperCase()}</div>
      
      {/* If your game uses words, this stays intact */}
      {role.word && (
        <div className="role-word">
          <span className="word-label">Word:</span>
          <span className="word-value">{role.word}</span>
        </div>
      )}
      
      {/* Dynamic Timer */}
      <div className="role-timer">
        ⏱️ {timeLeft} second{timeLeft !== 1 ? 's' : ''}
      </div>
    </div>
  );
};

export default RoleDisplay;
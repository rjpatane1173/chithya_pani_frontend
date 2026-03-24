import React, { useState, useEffect, useRef } from 'react';
import './GameAnimation.css';

const GameAnimation = ({ type, round, result }) => {
  const [countdown, setCountdown] = useState(3);
  const timerRef = useRef(null);

  useEffect(() => {
    if (type === 'countdown') {
      setCountdown(3);
      
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      
      timerRef.current = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [type, round]);

  const getAnimationContent = () => {
    switch(type) {
      case 'countdown':
        return (
          <div className="countdown-container">
            <div className="round-indicator">Round {round}</div>
            {countdown > 0 ? (
              <>
                <div className="countdown-number">{countdown}</div>
                <div className="countdown-text">Get Ready...</div>
              </>
            ) : (
              <div className="countdown-go">GO!</div>
            )}
          </div>
        );

      case 'score':
        return (
          <div className="score-calculation">
            <div className="calculating-text">Calculating Scores</div>
            <div className="calculating-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
            
            {result && (
              <div className="result-animation">
                <div className="result-icon">💰</div>
                <div className="result-message">{result.message}</div>
              </div>
            )}
          </div>
        );

      case 'thief-caught':
        return (
          <div className="thief-caught">
            <div className="caught-icon">🚨</div>
            <div className="caught-text">THIEF CAUGHT!</div>
            <div className="caught-subtext">+500 points for Police</div>
          </div>
        );

      case 'thief-escaped':
        return (
          <div className="thief-escaped">
            <div className="escaped-icon">🏃</div>
            <div className="escaped-text">THIEF ESCAPED!</div>
            <div className="escaped-subtext">+500 points for Thief</div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className={`game-animation ${type}-animation`}>
      {getAnimationContent()}
    </div>
  );
};

export default GameAnimation;
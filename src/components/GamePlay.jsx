import React, { useState, useEffect, useRef } from 'react';
import api from '../api/axios';
import { useGame } from '../contexts/GameContext';
import RoleDisplay from './RoleDisplay';
import GameAnimation from './GameAnimation';
import ScoreCard from './ScoreCard';
import PlayerCard from './PlayerCard';
import './GamePlay.css';
import { useNavigate } from 'react-router-dom';

const GamePlay = ({ roomCode }) => {
  const [myRole, setMyRole] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [gamePhase, setGamePhase] = useState('countdown');
  const [policeList, setPoliceList] = useState([]);
  const [players, setPlayers] = useState([]);
  const [scores, setScores] = useState({});
  const [suspects, setSuspects] = useState([]);
  const [mySuspects, setMySuspects] = useState([]);
  const [selectedTarget, setSelectedTarget] = useState(null);
  const [finalTarget, setFinalTarget] = useState(null);
  const [finalTargetName, setFinalTargetName] = useState(null);
  const [showScoreCalculation, setShowScoreCalculation] = useState(false);
  const [calculationResult, setCalculationResult] = useState(null);
  const [guessSubmitted, setGuessSubmitted] = useState(false);
  const [roundEnded, setRoundEnded] = useState(false);
  const [showScorecard, setShowScorecard] = useState(false);
  const [thiefReveal, setThiefReveal] = useState(null);
  const [showThiefReveal, setShowThiefReveal] = useState(false);

  const [targetScore, setTargetScore] = useState(10000);
  const [revealCountdown, setRevealCountdown] = useState(8);

  const navigate = useNavigate();
  const timersRef = useRef([]);
  const roleFetchedForRound = useRef(null);
  const { playerId, isHost, currentRound, setCurrentRound, clearGameState } = useGame();

  // === NEW: Synchronous Winner Calculation ===
  // This completely prevents stale closures. It checks the live scores on every single render.
  const maxScore = players.length > 0 ? Math.max(...players.map(p => p.score || 0)) : 0;
  const isGameOver = maxScore >= targetScore;
  const winningPlayer = isGameOver ? players.find(p => (p.score || 0) === maxScore) : null;
  
  // Only show the winner screen if the round is over AND all animations have finished
  const showWinnerOverlay = roundEnded && !showScoreCalculation && !showThiefReveal && isGameOver;
  // ============================================

  useEffect(() => {
    if (!playerId) {
      navigate('/');
    }
  }, [playerId, navigate]);

  useEffect(() => {
    if (showThiefReveal && revealCountdown > 0) {
      const timerId = setTimeout(() => {
        setRevealCountdown(prev => prev - 1);
      }, 1000);
      
      timersRef.current.push(timerId);
      return () => clearTimeout(timerId);
    }
  }, [showThiefReveal, revealCountdown]);

  const isPolice = myRole?.role === 'POLICE';

  const roleEmojis = {
    'POLICE': '👮',
    'THIEF': '🦹',
    'KING': '🤴',
    'QUEEN': '👸'
  };

  const getRoleEmoji = (role) => {
    if (!role) return '';
    return roleEmojis[role] || '🎭';
  };

  const handleLeaveGame = () => {
    clearAllTimers();
    clearGameState();
    navigate('/');
  };

  const clearAllTimers = () => {
    timersRef.current.forEach(timer => clearTimeout(timer));
    timersRef.current = [];
  };

  useEffect(() => {
    fetchRoomDetails();
    const interval = setInterval(fetchRoomDetails, 2000);
    return () => {
      clearInterval(interval);
      clearAllTimers();
    };
  }, [roomCode, currentRound]);

  useEffect(() => {
    if (gamePhase === 'playing') {
      fetchSuspects();
      const interval = setInterval(fetchSuspects, 2000);
      return () => clearInterval(interval);
    }
  }, [gamePhase, currentRound]);

  useEffect(() => {
    if (currentRound > (roleFetchedForRound.current || 0)) {
      clearAllTimers();
      setGamePhase('countdown');
      setMyRole(null);
      setSuspects([]);
      setMySuspects([]);
      setSelectedTarget(null);
      setFinalTarget(null);
      setFinalTargetName(null);
      setGuessSubmitted(false);
      setRoundEnded(false);
      setCalculationResult(null);
      setThiefReveal(null);
      setShowThiefReveal(false);
      roleFetchedForRound.current = null;
    }
  }, [currentRound]);

  useEffect(() => {
    if (gamePhase === 'countdown' && !myRole) {
      const timer = setTimeout(() => {
        setGamePhase('role');
        fetchMyRole();
      }, 4000);
      
      timersRef.current.push(timer);
      return () => clearTimeout(timer);
    }
  }, [gamePhase]);

  useEffect(() => {
    if (gamePhase === 'role' && myRole) {
      const timer = setTimeout(() => {
        setGamePhase('playing');
        fetchPolice();
        fetchSuspects();
      }, 5000);
      
      timersRef.current.push(timer);
      return () => clearTimeout(timer);
    }
  }, [gamePhase, myRole]);

  useEffect(() => {
    if (players.length > 0) {
      const updatedScores = {};
      players.forEach(p => {
        updatedScores[p.id] = p.score || 0;
      });
      setScores(updatedScores);
    }
  }, [players]);

  // Trigger animation for NON-police players
  useEffect(() => {
    if (roundEnded && finalTarget && !guessSubmitted && !thiefReveal) {
      const targetPlayer = players.find(p => p.id === finalTarget);
      const thiefPlayer = players.find(p => p.role === 'THIEF');
      
      if (targetPlayer && thiefPlayer) {
        const isThiefCaught = targetPlayer.id === thiefPlayer.id;
        
        setFinalTargetName(targetPlayer.name);
        
        setThiefReveal({
          policeTarget: targetPlayer,
          actualThief: thiefPlayer,
          policeCaughtThief: isThiefCaught
        });
        
        setCalculationResult({
          success: true,
          thiefCaught: isThiefCaught,
          message: isThiefCaught ? 'Thief Caught! +500 for Police' : 'Thief Escaped! +500 for Thief',
          policeTarget: targetPlayer,
          actualThief: thiefPlayer
        });

        setShowScoreCalculation(true);
        
        const calcTimer = setTimeout(() => {
          setShowScoreCalculation(false);
          setRevealCountdown(8);
          setShowThiefReveal(true);
        }, 3000);

        const hideTimer = setTimeout(() => {
          setShowThiefReveal(false); // Game Over logic is now handled automatically at the top!
        }, 8000);

        timersRef.current.push(calcTimer, hideTimer);
      }
    }
  }, [roundEnded, finalTarget, players, guessSubmitted, thiefReveal]);

  const fetchRoomDetails = async () => {
    try {
      const response = await api.get(`/api/room/${roomCode}/`);
      
      if (response.data.current_round > currentRound) {
        setCurrentRound(response.data.current_round);
      }
      
      if (response.data.round_ended !== undefined) {
        setRoundEnded(response.data.round_ended);
      }

      if (response.data.police_target_id) {
        setFinalTarget(response.data.police_target_id);
      }
      
      if (response.data.target_score) {
        setTargetScore(response.data.target_score);
      }
      
      setPlayers(response.data.players);
      
      const updatedScores = {};
      response.data.players.forEach(p => {
        updatedScores[p.id] = p.score || 0;
      });
      setScores(updatedScores);
    } catch (err) {
      console.error('Failed to fetch room details:', err);
    }
  };

  const fetchMyRole = async () => {
    try {
      const response = await api.get('/api/my-role/', {
        params: { player_id: playerId, room_code: roomCode }
      });
      setMyRole(response.data);
      roleFetchedForRound.current = currentRound;
    } catch (err) {
      setError('Failed to fetch your role');
    } finally {
      setLoading(false);
    }
  };

  const fetchPolice = async () => {
    try {
      const response = await api.get('/api/police/', {
        params: { room_code: roomCode }
      });
      setPoliceList(response.data.police || []);
    } catch (error) {
      console.error('Failed to fetch police:', error);
    }
  };

  const fetchSuspects = async () => {
    try {
      const response = await api.get('/api/suspects/', {
        params: { room_code: roomCode }
      });
      
      setSuspects(response.data);
      
      if (isPolice && myRole) {
        const myMarkedTargets = response.data
          .filter(s => s.by === myRole.name)
          .map(s => s.target);
        setMySuspects(myMarkedTargets);
      }
    } catch (error) {
      console.error('Failed to fetch suspects:', error);
    }
  };

  const fetchScores = async () => {
    try {
      const response = await api.get(`/api/room/${roomCode}/`);
      const updatedScores = {};
      response.data.players.forEach(p => {
        updatedScores[p.id] = p.score || 0;
      });
      setScores(updatedScores);
      setPlayers(response.data.players);
    } catch (err) {
      console.error('Failed to fetch scores:', err);
    }
  };

  const handlePlayerSelect = async (player) => {
    if (!isPolice || guessSubmitted || finalTarget || roundEnded) return;

    const isCurrentlyMarked = isMarkedByMe(player.name);
    const maxSuspects = 1; 

    if (!isCurrentlyMarked && mySuspects.length >= maxSuspects) {
      const oldestSuspectName = mySuspects[0];
      const oldestSuspectPlayer = players.find(p => p.name === oldestSuspectName);

      if (oldestSuspectPlayer) {
        await toggleSuspect(oldestSuspectPlayer.id, oldestSuspectPlayer.name);
      }
    }

    setSelectedTarget(prev => prev === player.id ? null : player.id);
    await toggleSuspect(player.id, player.name);
  };

  const toggleSuspect = async (targetId, targetName) => {
    try {
      const response = await api.post('/api/suspect/', {
        player_id: playerId,
        target_id: targetId,
        room_code: roomCode
      });
      
      if (response.data.action === 'marked') {
        setMySuspects(prev => [...prev, targetName]);
      } else {
        setMySuspects(prev => prev.filter(name => name !== targetName));
      }
      
      await fetchSuspects();
      
    } catch (error) {
      console.error('Failed to toggle suspect:', error);
    }
  };

  const submitGuess = async () => {
    if (!selectedTarget) {
      setError('Please select a target first');
      return;
    }

    try {
      await api.post('/api/police-guess/', {
        player_id: playerId,
        target_id: selectedTarget,
        room_code: roomCode
      });

      setGuessSubmitted(true);
      
      const targetPlayer = players.find(p => p.id === selectedTarget);
      setFinalTarget(selectedTarget);
      setFinalTargetName(targetPlayer?.name);
      
      setShowScoreCalculation(true);
      
      await api.post('/api/calculate-score/', {
        room_code: roomCode
      });
      
      const thiefPlayer = players.find(p => p.role === 'THIEF');
      const isThiefCaught = targetPlayer?.role === 'THIEF';
      
      setThiefReveal({
        policeTarget: targetPlayer,
        actualThief: thiefPlayer,
        policeCaughtThief: isThiefCaught
      });
      
      setCalculationResult({
        success: true,
        thiefCaught: isThiefCaught,
        message: isThiefCaught ? 'Thief Caught! +500 for Police' : 'Thief Escaped! +500 for Thief',
        policeTarget: targetPlayer,
        actualThief: thiefPlayer
      });

      await fetchRoomDetails();
      await fetchScores();
      
      setTimeout(() => {
        setShowScoreCalculation(false);
        setRevealCountdown(8); 
        setShowThiefReveal(true);
      }, 3000);

      setTimeout(() => {
        setShowThiefReveal(false);
      }, 8000);

    } catch (error) {
      console.error('Failed to submit guess:', error);
      setError(error.response?.data?.error || 'Failed to submit guess');
    }
  };

  const nextRound = async () => {
    try {
      await api.post('/api/next-round/', {
        room_code: roomCode,
        player_id: playerId
      });
    } catch (err) {
      setError('Failed to start next round');
    }
  };

  const isPlayerSuspected = (playerName) => {
    return suspects.some(s => s.target === playerName);
  };

  const isMarkedByMe = (playerName) => {
    return isPolice && mySuspects.includes(playerName);
  };

  const policeIds = new Set(policeList.map(p => p.id));

  if (loading && !myRole) {
    return (
      <div className="text-center py-8">
        <div className="text-gray-600">Loading game...</div>
      </div>
    );
  }

  return (
    <div className="game-container">
      <div className="score-sidebar hidden md:block">
        <ScoreCard 
          players={players}
          scores={scores}
          currentRound={currentRound}
          policeList={policeList}
          finalTarget={finalTarget}
          suspects={suspects}
        />
      </div>

      {showScorecard && (
        <div className="mobile-scorecard-overlay" onClick={() => setShowScorecard(false)}>
          <div className="mobile-scorecard-content" onClick={(e) => e.stopPropagation()}>
            <button 
              className="mobile-scorecard-close"
              onClick={() => setShowScorecard(false)}
            >
              ✕
            </button>
            <ScoreCard 
              players={players}
              scores={scores}
              currentRound={currentRound}
              policeList={policeList}
              finalTarget={finalTarget}
              suspects={suspects}
            />
          </div>
        </div>
      )}

      <div className="main-content">
        {showScoreCalculation && (
          <div className="calculation-overlay">
            <GameAnimation 
              type="score" 
              result={calculationResult}
              thiefCaught={calculationResult?.thiefCaught}
            />
          </div>
        )}

        {/* {showThiefReveal && thiefReveal && !isGameOver && (
          <div className="thief-reveal-overlay" style={{ zIndex: 2000 }}>
            <div className="thief-reveal-content">
              <h2 className="text-3xl font-bold mb-6 text-center">🎭 Round Results 🎭</h2>
              
              <div className="reveal-grid">
                <div className="reveal-card police-target">
                  <div className="reveal-header bg-blue-500 text-white p-3 rounded-t-lg">
                    <h3 className="text-xl font-bold">👮 Police Chose</h3>
                  </div>
                  <div className="reveal-body p-6 bg-white rounded-b-lg shadow-lg text-gray-800">
                    <p className="text-2xl font-bold mb-2">{thiefReveal.policeTarget?.name}</p>
                    <p className="text-lg text-gray-600 mb-4">Role: {thiefReveal.policeTarget?.role}</p>
                    {thiefReveal.policeCaughtThief ? (
                      <div className="bg-green-100 text-green-700 p-3 rounded-lg">
                        <span className="font-bold">✓ CORRECT GUESS!</span>
                      </div>
                    ) : (
                      <div className="bg-red-100 text-red-700 p-3 rounded-lg">
                        <span className="font-bold">✗ WRONG GUESS</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="vs-divider">
                  <span className="text-2xl font-bold text-gray-300">VS</span>
                </div>

                <div className="reveal-card actual-thief">
                  <div className="reveal-header bg-red-500 text-white p-3 rounded-t-lg">
                    <h3 className="text-xl font-bold">🦹 Actual Thief</h3>
                  </div>
                  <div className="reveal-body p-6 bg-white rounded-b-lg shadow-lg text-gray-800">
                    <p className="text-2xl font-bold mb-2">{thiefReveal.actualThief?.name}</p>
                    <p className="text-lg text-gray-600 mb-4">Role: THIEF</p>
                    {thiefReveal.policeCaughtThief ? (
                      <div className="bg-red-100 text-red-700 p-3 rounded-lg">
                        <span className="font-bold">⚖️ THIEF CAUGHT!</span>
                      </div>
                    ) : (
                      <div className="bg-green-100 text-green-700 p-3 rounded-lg">
                        <span className="font-bold">💰 THIEF ESCAPED!</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="score-summary mt-6 p-4 bg-gray-100 rounded-lg text-gray-800">
                <p className="text-lg text-center font-bold">
                  {thiefReveal.policeCaughtThief ? (
                    <span className="text-green-600">+500 Points for Police! Thief gets 0 points.</span>
                  ) : (
                    <span className="text-red-600">+500 Points for Thief! Police get 0 points.</span>
                  )}
                </p>
              </div>

              <div className="updated-scores mt-4">
                <h4 className="text-lg font-bold mb-2 text-white">📊 Updated Scores:</h4>
                <div className="scores-list grid grid-cols-2 gap-2">
                  {players.map(player => (
                    <div key={player.id} className="score-item flex justify-between p-2 bg-gray-50 rounded text-gray-800">
                      <span>{player.name}:</span>
                      <span className="font-bold">{player.score || 0}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 text-center text-white/80 font-bold text-xl animate-pulse">
                Proceeding in {revealCountdown}...
              </div>
            </div>
          </div>
        )} */}

        {/* Updated Winner Overlay with Synchronous Check */}
        {showWinnerOverlay && winningPlayer && (
          <div className="thief-reveal-overlay" style={{ zIndex: 3000 }}>
            <div className="thief-reveal-content text-center animate-bounce">
              <div className="text-6xl mb-4">🏆</div>
              <h2 className="text-4xl font-bold mb-2 text-yellow-300">GAME OVER!</h2>
              <h3 className="text-2xl font-bold mb-6 text-white">Target Score Reached</h3>
              
              <div className="bg-white text-black p-8 rounded-xl shadow-2xl mb-8 transform scale-110">
                <p className="text-gray-500 font-bold uppercase tracking-wider mb-2">Grand Champion</p>
                <p className="text-5xl font-black text-indigo-600 mb-2">{winningPlayer.name}</p>
                <p className="text-2xl font-bold text-green-500">{winningPlayer.score} Points</p>
              </div>

              <button 
                onClick={handleLeaveGame}
                className="bg-red-500 hover:bg-red-600 text-white font-bold py-4 px-8 rounded-lg text-xl transition-all shadow-lg hover:scale-105"
              >
                🏠 Return to Main Menu
              </button>
            </div>
          </div>
        )}

        {gamePhase === 'countdown' && (
          <GameAnimation type="countdown" round={currentRound} />
        )}

        {gamePhase === 'role' && myRole && (
          <div className="role-display-container">
            <RoleDisplay role={myRole} />
          </div>
        )}

        {gamePhase === 'playing' && (
          <div className="playing-container">
            <div className="md:hidden mb-4 px-4">
              <button
                onClick={() => setShowScorecard(true)}
                className="w-full bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white font-bold py-2 px-4 rounded-lg transition-all duration-300 shadow-md"
              >
                📊 View Scores
              </button>
            </div>

            <div className="game-info">
              <div className="flex justify-between items-center mb-4 border-b pb-2">
                <h2 className="text-2xl font-bold">Round {currentRound} in Progress</h2>
                {/* <button 
                  onClick={handleLeaveGame}
                  className="bg-gray-200 hover:bg-red-100 text-gray-700 hover:text-red-700 px-3 py-1 rounded-md text-sm font-semibold transition-colors"
                  title="Leave the game"
                >
                  🚪 Leave Room
                </button> */}
              </div>

              <p className="text-gray-700 mb-4 text-lg">
                Your role: <span className="font-bold text-indigo-600">
                  {myRole?.role} {getRoleEmoji(myRole?.role)}
                </span>
              </p>
              
              {roundEnded && !isGameOver && (
                <div className="round-ended-banner mb-4 p-3 bg-yellow-100 border-2 border-yellow-400 rounded-lg">
                  <p className="text-yellow-700 font-bold text-center">
                    ⏰ Round {currentRound} Complete! {isHost ? 'You can start the next round.' : 'Waiting for host...'}
                  </p>
                </div>
              )}
              
              {finalTarget && !showThiefReveal && !isGameOver && (
                <div className="final-target-announcement mb-6">
                  <div className={`border-4 rounded-lg p-4 text-center animate-pulse ${
                    !calculationResult ? 'bg-yellow-50 border-yellow-400' : 
                    calculationResult.thiefCaught ? 'bg-green-100 border-green-500' : 'bg-red-100 border-red-500'
                  }`}>
                    <h3 className={`text-2xl font-bold mb-2 ${
                      !calculationResult ? 'text-yellow-600' : 
                      calculationResult.thiefCaught ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {!calculationResult ? '⏳ CALCULATING RESULTS... ⏳' : '🚨 FINAL RESULTS 🚨'}
                    </h3>
                    
                    <p className="text-xl mb-2 text-gray-700">
                      Police chose: <span className="font-bold text-gray-900 text-2xl">{finalTargetName}</span>
                    </p>

                    {calculationResult && (
                      <>
                        {!calculationResult.thiefCaught && (
                          <p className="text-xl mb-4 text-gray-700">
                            Real Thief was: <span className="font-bold text-gray-900 text-2xl">{calculationResult.actualThief?.name}</span>
                          </p>
                        )}
                        
                        <div className={`inline-block px-4 py-2 mt-2 text-lg font-bold rounded-lg ${
                          calculationResult.thiefCaught 
                            ? 'bg-green-200 text-green-800' 
                            : 'bg-red-200 text-red-800'
                        }`}>
                          {calculationResult.message}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              )}

              {isPolice && !guessSubmitted && !finalTarget && !roundEnded && (
                <div className="police-actions mb-6 p-4 bg-blue-50 rounded-lg border-2 border-blue-300">
                  <h3 className="text-xl font-bold text-blue-600 mb-3">👮 Police Actions</h3>
                  <p className="text-sm text-gray-600 mb-2">
                    Click on players to <span className="font-bold text-red-600">MARK</span> or <span className="font-bold text-green-600">UNMARK</span> them as suspects
                  </p>
                  <p className="text-sm font-semibold text-blue-700 mb-4">
                    Selected target: {selectedTarget ? players.find(p => p.id === selectedTarget)?.name : 'None'}
                  </p>
                  
                  <div className="flex gap-2">
                    <button
                      onClick={submitGuess}
                      disabled={!selectedTarget}
                      className={`flex-1 px-6 py-3 rounded-lg font-bold text-lg ${
                        selectedTarget 
                          ? 'bg-red-500 hover:bg-red-600 text-white animate-pulse'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      🎯 Submit Final Guess
                    </button>
                  </div>
                </div>
              )}

              <div className="players-grid">
                {players
                  .filter(p => p.id !== playerId)
                  .map((player) => (
                    <PlayerCard
                      key={player.id}
                      player={player}
                      isSelectable={isPolice && !guessSubmitted && !finalTarget && !roundEnded}
                      isSelected={selectedTarget === player.id}
                      isFinalTarget={finalTarget === player.id}
                      isSuspected={isPlayerSuspected(player.name)}
                      isMarkedByMe={isMarkedByMe(player.name)}
                      onSelect={() => handlePlayerSelect(player)}
                      isKnownPolice={policeIds.has(player.id)}
                    />
                  ))}
              </div>

              <div className="my-card mt-6">
                <h3 className="text-lg font-semibold mb-2">You</h3>
                <PlayerCard
                  player={players.find(p => p.id === playerId)}
                  isSelf={true}
                  isFinalTarget={finalTarget === playerId}
                  isSuspected={isPlayerSuspected(players.find(p => p.id === playerId)?.name)}
                  isMarkedByMe={false}
                  isKnownPolice={policeIds.has(playerId)}
                />
              </div>
            </div>

            {/* Host Controls */}
            {isHost && roundEnded && !isGameOver && !showScoreCalculation && !showThiefReveal && (
              <div className="host-controls mt-8 animate-fadeIn">
                <div className="bg-yellow-100 border-2 border-yellow-400 rounded-lg p-4 mb-4">
                  <p className="text-yellow-700 font-bold text-center">
                    Round {currentRound} Complete! Ready for next round.
                  </p>
                </div>
                <button
                  onClick={nextRound}
                  className="w-full bg-green-500 text-white px-6 py-4 rounded-lg hover:bg-green-600 font-bold text-xl animate-pulse shadow-lg"
                >
                  🚀 Start Round {currentRound + 1}
                </button>
              </div>
            )}

            {/* Non-Host Waiting Message */}
            {!isHost && roundEnded && !isGameOver && !showScoreCalculation && !showThiefReveal && (
              <div className="mt-8 text-center p-4 bg-gray-100 rounded-lg animate-fadeIn">
                <p className="text-gray-600 font-bold text-lg">Round {currentRound} complete.</p>
                <p className="text-gray-500 mt-2">Waiting for host to start next round...</p>
              </div>
            )}
          </div>
        )}

        {error && (
          <div className="error-message mt-4 p-4 bg-red-100 text-red-700 rounded-lg text-center shadow-md">
            <p className="mb-4 font-semibold">{error}</p>
            <button 
              onClick={handleLeaveGame}
              className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-6 rounded-lg transition-colors"
            >
              🏠 Return to Home Page
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default GamePlay;
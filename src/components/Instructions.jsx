// import React, { useState } from 'react';
// import './Instructions.css';

// const Instructions = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   const toggleInstructions = () => {
//     setIsOpen(!isOpen);
//   };

//   return (
//     <>
//       {/* Help Button */}
//       <button
//         onClick={toggleInstructions}
//         className="instructions-button"
//         title="Show game instructions"
//         aria-label="Show instructions"
//       >
//         ?
//       </button>

//       {/* Modal Overlay */}
//       {isOpen && (
//         <div className="instructions-overlay" onClick={toggleInstructions}>
//           <div 
//             className="instructions-modal" 
//             onClick={(e) => e.stopPropagation()}
//           >
//             <button
//               className="close-button"
//               onClick={toggleInstructions}
//               aria-label="Close instructions"
//             >
//               ✕
//             </button>

//             <h2 className="instructions-title">How to Play</h2>

//             <div className="instructions-content">
//               <div className="instruction-section">
//                 <h3>🎮 Game Overview</h3>
//                 <p>
//                   Welcome to <strong>Chithya-Pani</strong> (a modern take on the classic Raja, Mantri, Chor, Sipahi)! 
//                   This is a 4-player social deduction game where the Police must find the hidden Thief.
//                 </p>
//               </div>

//               <div className="instruction-section">
//                 <h3>👤 The 4 Roles</h3>
//                 <ul>
//                   <li><strong>🤴 King:</strong> The royal ruler. Automatically earns top points if the Police succeeds.</li>
//                   <li><strong>👸 Queen:</strong> The royal advisor. Earns high points if the Police succeeds.</li>
//                   <li><strong>👮 Police:</strong> The investigator. You must figure out who the Thief is and make the final guess!</li>
//                   <li><strong>🦹 Thief:</strong> The culprit. Hide your identity, bluff, and trick the Police into guessing someone else.</li>
//                 </ul>
//               </div>

//               <div className="instruction-section">
//                 <h3>🎯 How to Play</h3>
//                 <ol>
//                   <li>Gather exactly <strong>4 players</strong> in a room and start the game.</li>
//                   <li>Each round, a 5-second timer will reveal your secret role.</li>
//                   <li><strong>If you are the Police:</strong>
//                     <ul>
//                       <li>The game board will let you select and mark suspects.</li>
//                       <li>Observe your friends in real life or on call. Who is acting suspicious?</li>
//                       <li>Select your final target and click "Submit Final Guess".</li>
//                     </ul>
//                   </li>
//                   <li><strong>If you are NOT the Police:</strong>
//                     <ul>
//                       <li>Sit tight and try to act naturally!</li>
//                       <li>If you're the Thief, pretend to be the King or Queen to avoid getting caught.</li>
//                     </ul>
//                   </li>
//                   <li>After the Police makes their guess, the round ends and points are awarded!</li>
//                 </ol>
//               </div>

//               <div className="instruction-section">
//                 <h3>⭐ Scoring System</h3>
//                 <p>Points are awarded based on whether the Police catches the Thief or not:</p>
//                 <ul>
//                   <li><strong>✅ If Police CAUGHT the Thief:</strong>
//                     <ul>
//                       <li>🤴 King gets <strong>+1000 points</strong></li>
//                       <li>👸 Queen gets <strong>+800 points</strong></li>
//                       <li>👮 Police gets <strong>+500 points</strong></li>
//                       <li>🦹 Thief reduces by  <strong>250 points</strong></li>
//                     </ul>
//                   </li>
//                   <li><strong>❌ If Police GUESSED WRONG:</strong>
//                     <ul>
//                       <li>🦹 Thief successfully escapes and gets <strong>+500 points!</strong></li>
//                       <li>Police, King, and Queen get <strong>0 points</strong> for that round.</li>
//                     </ul>
//                   </li>
//                 </ul>
//                 <p className="mt-2 font-bold text-indigo-600">The first player to reach the Target Score wins the game!</p>
//               </div>

//               <div className="instruction-section">
//                 <h3>💡 Pro Tips</h3>
//                 <ul>
//                   <li><strong>Police:</strong> Look for players who are overly quiet or grinning too much. Use the red cards to test their reactions!</li>
//                   <li><strong>Thief:</strong> Confidence is key. Look the Police straight in the eye and pretend you are the King!</li>
//                   <li><strong>King/Queen:</strong> You can try to act a little suspicious just to confuse the Police and make the game funnier!</li>
//                 </ul>
//               </div>
//             </div>

//             <button
//               className="close-modal-button"
//               onClick={toggleInstructions}
//             >
//               Got it, let's play!
//             </button>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default Instructions;

import React, { useState } from 'react';
import './Instructions.css';

const Instructions = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleInstructions = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      {/* Help Button */}
      <button
        onClick={toggleInstructions}
        className="instructions-button"
        title="Show game instructions"
        aria-label="Show instructions"
      >
        ?
      </button>

      {/* Modal Overlay */}
      {isOpen && (
        <div className="instructions-overlay" onClick={toggleInstructions}>
          <div 
            className="instructions-modal" 
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-button"
              onClick={toggleInstructions}
              aria-label="Close instructions"
            >
              ✕
            </button>

            <h2 className="instructions-title">How to Play</h2>

            <div className="instructions-content">
              <div className="instruction-section">
                <h3>🎮 Game Overview</h3>
                <p>
                  Welcome to <strong>Chithya-Pani</strong> (a modern take on the classic Raja, Mantri, Chor, Sipahi)! 
                  This is a 4-player social deduction game where the Police must find the hidden Thief.
                </p>
              </div>

              <div className="instruction-section">
                <h3>👤 The 4 Roles</h3>
                <ul>
                  <li><strong>🤴 King:</strong> The royal ruler. Automatically earns top points if the Police succeeds.</li>
                  <li><strong>👸 Queen:</strong> The royal advisor. Earns high points if the Police succeeds.</li>
                  <li><strong>👮 Police:</strong> The investigator. You must figure out who the Thief is and make the final guess!</li>
                  <li><strong>🦹 Thief:</strong> The culprit. Hide your identity, bluff, and trick the Police into guessing someone else.</li>
                </ul>
              </div>

              <div className="instruction-section">
                <h3>🎯 How to Play</h3>
                <ol>
                  <li>Gather exactly <strong>4 players</strong> in a room and start the game.</li>
                  <li>Each round, a 5-second timer will reveal your secret role.</li>
                  <li><strong>If you are the Police:</strong>
                    <ul>
                      <li>The game board will let you select and mark suspects.</li>
                      <li>Observe your friends in real life or on call. Who is acting suspicious?</li>
                      <li>Select your final target and click "Submit Final Guess".</li>
                    </ul>
                  </li>
                  <li><strong>If you are NOT the Police:</strong>
                    <ul>
                      <li>Sit tight and try to act naturally!</li>
                      <li>If you're the Thief, pretend to be the King or Queen to avoid getting caught.</li>
                    </ul>
                  </li>
                  <li>After the Police makes their guess, the round ends and points are awarded!</li>
                </ol>
              </div>

              <div className="instruction-section">
                <h3>⭐ Scoring System</h3>
                <p>Points are awarded based on whether the Police catches the Thief or not:</p>
                <ul>
                  <li><strong>✅ If Police CAUGHT the Thief:</strong>
                    <ul>
                      <li>🤴 King gets <strong>+1000 points</strong></li>
                      <li>👸 Queen gets <strong>+800 points</strong></li>
                      <li>👮 Police gets <strong>+500 points</strong></li>
                      <li>🦹 Thief reduces by  <strong>250 points</strong></li>
                    </ul>
                  </li>
                  <li><strong>❌ If Police GUESSED WRONG:</strong>
                    <ul>
                      <li>🦹 Thief successfully escapes and gets <strong>+500 points!</strong></li>
                      <li>Police, King, and Queen get <strong>0 points</strong> for that round.</li>
                    </ul>
                  </li>
                </ul>
                <p className="mt-2 font-bold text-indigo-600">The first player to reach the Target Score wins the game!</p>
              </div>

              <div className="instruction-section">
                <h3>💡 Pro Tips</h3>
                <ul>
                  <li><strong>Police:</strong> Look for players who are overly quiet or grinning too much. Use the red cards to test their reactions!</li>
                  <li><strong>Thief:</strong> Confidence is key. Look the Police straight in the eye and pretend you are the King!</li>
                  <li><strong>King/Queen:</strong> You can try to act a little suspicious just to confuse the Police and make the game funnier!</li>
                </ul>
              </div>

              {/* NEW: Developer & Feedback Section */}
              <div className="instruction-section" style={{ 
                backgroundColor: 'rgba(79, 70, 229, 0.1)', 
                padding: '16px', 
                borderRadius: '12px',
                border: '1px dashed rgba(79, 70, 229, 0.3)'
              }}>
                <h3 style={{ color: '#4f46e5', marginBottom: '8px' }}>🛠️ About & Feedback</h3>
                <p style={{ margin: 0, fontSize: '0.95rem', color: '#4b5563' }}>
                  This game is currently in active development by <strong><a 
            href="https://www.linkedin.com/in/rjpatane1173" 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ color: '#818cf8', textDecoration: 'none', fontWeight: 'bold' }}
          >
            R J Patane
          </a></strong>. 
                  If you encounter any bugs, have fun feature suggestions, or just want to leave feedback, feel free to reach out at: <br/>
                  <a 
                    href="mailto:pc.rushikeshpatane@gmail.com" 
                    style={{ color: '#4f46e5', fontWeight: 'bold', textDecoration: 'underline' }}
                  >
                    pc.rushikeshpatane@gmail.com
                  </a>
                </p>
              </div>

            </div>

            <button
              className="close-modal-button"
              onClick={toggleInstructions}
            >
              Got it, let's play!
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Instructions;
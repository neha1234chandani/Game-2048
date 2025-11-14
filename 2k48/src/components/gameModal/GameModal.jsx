import React from 'react';
import './GameModal.css';

const GameModal = ({ isVisible, type, onRestart, onContinue }) => {
  if (!isVisible) return null;

  const isWin = type === 'win';

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2 className={`modal-title ${type}`}>
          {isWin ? 'You Win!' : 'Game Over!'}
        </h2>
        <p className="modal-message">
          {isWin 
            ? 'Congratulations! You reached 2048!' 
            : 'No more moves available. Try again!'
          }
        </p>
        <div className="modal-buttons">
          <button className="modal-btn restart-btn" onClick={onRestart}>
            Try Again
          </button>
          {isWin && (
            <button className="modal-btn continue-btn" onClick={onContinue}>
              Keep Going
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default GameModal;
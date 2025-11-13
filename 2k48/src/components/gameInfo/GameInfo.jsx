import React from 'react';
import { countZeros } from '../../utils/gameLogic';
import './GameInfo.css';

const GameInfo = ({ grid, score, bestScore, onReset }) => {
  return (
    <div className="game-info">
      <h2>2048</h2>
      <div className="scores">
        <div className="score-box">
          <div className="score-label">SCORE</div>
          <div className="score-value">{score}</div>
        </div>
        <div className="score-box">
          <div className="score-label">BEST</div>
          <div className="score-value">{bestScore}</div>
        </div>
      </div>
      <button className="reset-btn" onClick={onReset}>New Game</button>
      <p>Empty cells: {countZeros(grid)}</p>
    </div>
  );
};

export default GameInfo;
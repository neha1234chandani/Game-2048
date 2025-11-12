import React from 'react';
import { countZeros } from '../../utils/gameLogic';
import './GameInfo.css';

const GameInfo = ({ grid }) => {
  return (
    <div className="game-info">
      <h2>2048 Grid</h2>
      <p>Count of zeros: {countZeros(grid)}</p>
    </div>
  );
};

export default GameInfo;
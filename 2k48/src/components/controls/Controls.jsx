import React from 'react';
import './Controls.css';

const Controls = ({ onLeft, onRight, onUp, onDown, onAddRandom }) => {
  return (
    <div className="buttons">
      <button onClick={onLeft}>Left</button>
      <button onClick={onRight}>Right</button>
      <button onClick={onUp}>Up</button>
      <button onClick={onDown}>Down</button>
      <button onClick={onAddRandom}>Add Random Tile</button>
    </div>
  );
};

export default Controls;
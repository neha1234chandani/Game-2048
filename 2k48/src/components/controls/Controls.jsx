import React from 'react';
import './Controls.css';

const Controls = ({ onLeft, onRight, onUp, onDown, disabled = false }) => {
  return (
    <div className="buttons">
      <button onClick={onLeft} disabled={disabled}>Left</button>
      <button onClick={onRight} disabled={disabled}>Right</button>
      <button onClick={onUp} disabled={disabled}>Up</button>
      <button onClick={onDown} disabled={disabled}>Down</button>
    </div>
  );
};

export default Controls;
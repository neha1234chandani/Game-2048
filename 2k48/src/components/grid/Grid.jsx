import React from 'react';
import '../grid/style.css';

const Grid = ({ grid }) => {
  return (
    <div className="grid">
      {grid.flat().map((cell, idx) => (
        <div key={idx} className="cell">
          {cell !== 0 ? cell : ''}
        </div>
      ))}
    </div>
  );
};

export default Grid;
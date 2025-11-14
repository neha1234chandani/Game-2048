import React from 'react';
import '../grid/style.css';

const Grid = ({ grid }) => {
  const getTileClass = (value) => {
    if (value === 0) return 'cell empty';
    return `cell tile-${value}`;
  };

  return (
    <div className="game-container">
      <div className="grid-container">
        <div className="grid-background">
          {Array(16).fill().map((_, index) => (
            <div key={index} className="grid-cell"></div>
          ))}
        </div>
        <div className="tile-container">
          {grid.map((row, i) => 
            row.map((cell, j) => (
              cell !== 0 && (
                <div 
                  key={`${i}-${j}-${cell}`}
                  className={getTileClass(cell)}
                  style={{
                    transform: `translate(${j * 85}px, ${i * 85}px)`
                  }}
                >
                  {cell}
                </div>
              )
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Grid;
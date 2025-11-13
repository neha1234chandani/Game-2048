import React, { useEffect } from 'react';
import { useGame } from '../../hooks/useGame';
import Grid from './Grid';
import Controls from '../controls/Controls';
import GameInfo from '../gameInfo/GameInfo';

const GridGame = () => {
  const {
    grid,
    score,
    bestScore,
    handleLeft,
    handleRight,
    handleUp,
    handleDown,
    handleAddRandom,
    resetGame
  } = useGame();
  

  useEffect(() => {
    const handleKeyPress = (e) => {
      switch (e.key) {
        case 'ArrowLeft':
          handleLeft();
          break;
        case 'ArrowRight':
          handleRight();
          break;
        case 'ArrowUp':
          handleUp();
          break;
        case 'ArrowDown':
          handleDown();
          break;
        default:
          break;
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => {
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [handleLeft, handleRight, handleUp, handleDown]);

  return (
    <>
      <GameInfo 
        grid={grid} 
        score={score} 
        bestScore={bestScore} 
        onReset={resetGame} 
      />
      <Grid grid={grid} />
      <Controls
        onLeft={handleLeft}
        onRight={handleRight}
        onUp={handleUp}
        onDown={handleDown}
        onAddRandom={handleAddRandom}
      />
    </>
  );
};

export default GridGame;

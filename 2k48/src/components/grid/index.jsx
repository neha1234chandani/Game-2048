import React, { useEffect } from 'react';
import { useGame } from '../../hooks/useGame';
import Grid from './Grid';
import Controls from '../controls/Controls';
import GameInfo from '../gameInfo/GameInfo';
import GameModal from '../gameModal/GameModal';

const GridGame = () => {
  const {
    grid,
    score,
    bestScore,
    gameWon,
    gameOver,
    handleLeft,
    handleRight,
    handleUp,
    handleDown,
    resetGame,
    continueGame
  } = useGame();
  

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (gameOver || gameWon) return;
      
      e.preventDefault(); 
      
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
  }, [handleLeft, handleRight, handleUp, handleDown, gameOver, gameWon]);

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
        disabled={gameOver || gameWon}
      />
      <GameModal 
        isVisible={gameWon}
        type="win"
        onRestart={resetGame}
        onContinue={continueGame}
      />
      <GameModal 
        isVisible={gameOver}
        type="gameOver"
        onRestart={resetGame}
      />
    </>
  );
};

export default GridGame;

import { useState } from 'react';
import { 
  initialGrid, 
  moveLeft, 
  moveRight,
  moveUp,
  moveDown,
  addRandomTile,
  hasWon,
  isGameOver
} from '../utils/gameLogic';

export const useGame = () => {
  const [grid, setGrid] = useState(() => {
    let newGrid = initialGrid();
    newGrid = addRandomTile(newGrid);
    newGrid = addRandomTile(newGrid);
    return newGrid;
  });

   const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(() => {
    return parseInt(localStorage.getItem('bestScore')) || 0;
  });
  const [gameWon, setGameWon] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  const makeMove = (moveFunction) => {
    if (gameOver || gameWon) return; 
    
    setGrid(prev => {
      const result = moveFunction(prev);
      const newGrid = result.grid;
      const moveScore = result.totalScore;
      const hasChanged = result.hasChanged;
      
      if (!hasChanged) return prev;
      
      setScore(prevScore => {
        const newScore = prevScore + moveScore;
        setBestScore(prevBest => {
          const newBest = Math.max(prevBest, newScore);
          localStorage.setItem('bestScore', newBest.toString());
          return newBest;
        });
        return newScore;
      });
      
      const gridWithNewTile = addRandomTile(newGrid);
      
      if (hasWon(gridWithNewTile) && !gameWon) {
        setGameWon(true);
      }
      
      if (isGameOver(gridWithNewTile)) {
        setGameOver(true);
      }
      
      return gridWithNewTile;
    });
  };

  const handleLeft = () => makeMove(moveLeft);
  const handleRight = () => makeMove(moveRight);
  const handleUp = () => makeMove(moveUp);
  const handleDown = () => makeMove(moveDown);
  const handleAddRandom = () => setGrid(prev => addRandomTile(prev));

  const resetGame = () => {
    let newGrid = initialGrid();
    newGrid = addRandomTile(newGrid);
    newGrid = addRandomTile(newGrid);
    setGrid(newGrid);
    setScore(0);
    setGameWon(false);
    setGameOver(false);
  };
  
  const continueGame = () => {
    setGameWon(false); 
  };

  return {
    grid,
    score,
    bestScore,
    gameWon,
    gameOver,
    handleLeft,
    handleRight,
    handleUp,
    handleDown,
    handleAddRandom,
    resetGame,
    continueGame
  };
};
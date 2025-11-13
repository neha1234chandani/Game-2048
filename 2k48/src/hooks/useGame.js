import { useState } from 'react';
import { 
  initialGrid, 
  moveLeft, 
  moveRight,
  moveUp,
  moveDown,
  addRandomTile 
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

  const makeMove = (moveFunction) => {
    setGrid(prev => {
      const result = moveFunction(prev);
      const newGrid = result.grid;
      const moveScore = result.totalScore;
      
      setScore(prevScore => {
        const newScore = prevScore + moveScore;
        setBestScore(prevBest => {
          const newBest = Math.max(prevBest, newScore);
          localStorage.setItem('bestScore', newBest.toString());
          return newBest;
        });
        return newScore;
      });
      
      if (JSON.stringify(prev) !== JSON.stringify(newGrid)) {
        return addRandomTile(newGrid);
      }
      return prev;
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
  };

  return {
    grid,
    score,
    bestScore,
    handleLeft,
    handleRight,
    handleUp,
    handleDown,
    handleAddRandom,
    resetGame
  };
};
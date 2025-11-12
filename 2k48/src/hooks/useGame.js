import { useState } from 'react';
import { 
  initialGrid, 
  moveLeft, 
  reverseRows, 
  transposeGrid, 
  addRandomTile 
} from '../utils/gameLogic';

export const useGame = () => {
  const [grid, setGrid] = useState(() => {
    let newGrid = initialGrid();
    newGrid = addRandomTile(newGrid);
    newGrid = addRandomTile(newGrid);
    return newGrid;
  });

  const makeMove = (moveFunction) => {
    setGrid(prev => {
      const newGrid = moveFunction(prev);
      if (JSON.stringify(prev) !== JSON.stringify(newGrid)) {
        return addRandomTile(newGrid);
      }
      return prev;
    });
  };

  const handleLeft = () => makeMove(moveLeft);
  const handleRight = () => makeMove(prev => reverseRows(moveLeft(reverseRows(prev))));
  const handleUp = () => makeMove(prev => transposeGrid(moveLeft(transposeGrid(prev))));
  const handleDown = () => makeMove(prev => transposeGrid(reverseRows(moveLeft(reverseRows(transposeGrid(prev))))));
  const handleAddRandom = () => setGrid(prev => addRandomTile(prev));

  return {
    grid,
    handleLeft,
    handleRight,
    handleUp,
    handleDown,
    handleAddRandom
  };
};
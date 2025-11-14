
export const initialGrid = () => Array(4).fill().map(() => Array(4).fill(0));

export const leftShiftRow = (row) => {
  let score = 0;
  let filtered = row.filter(num => num !== 0);
  for (let i = 0; i < filtered.length - 1; i++) {
    if (filtered[i] === filtered[i + 1]) {
      filtered[i] *= 2;
      score += filtered[i];
      filtered[i + 1] = 0;
    }
  }
  filtered = filtered.filter(num => num !== 0);
  while (filtered.length < 4) filtered.push(0);
  return { row: filtered, score };
};

export const moveLeft = (grid) => {
  let totalScore = 0;
  const newGrid = grid.map(row => {
    const result = leftShiftRow([...row]);
    totalScore += result.score;
    return result.row;
  });
  
  const hasChanged = JSON.stringify(grid) !== JSON.stringify(newGrid);
  
  return { grid: newGrid, totalScore, hasChanged };
};

export const reverseRow = (row) => [...row].reverse();

export const reverseRows = (grid) => grid.map(row => reverseRow(row));

export const transposeGrid = (grid) => grid[0].map((_, i) => grid.map(row => row[i]));

export const addRandomTile = (grid) => {
  const emptyCells = [];
  grid.forEach((row, r) => row.forEach((cell, c) => {
    if (cell === 0) emptyCells.push({ r, c });
  }));
  if (emptyCells.length === 0) return grid;

  const { r, c } = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  const newGrid = grid.map(row => [...row]);
  newGrid[r][c] = Math.random() < 0.9 ? 2 : 4;
  return newGrid;
};

export const moveRight = (grid) => {
  const reversed = reverseRows(grid);
  const result = moveLeft(reversed);
  return { grid: reverseRows(result.grid), totalScore: result.totalScore, hasChanged: result.hasChanged };
};

export const moveUp = (grid) => {
  const transposed = transposeGrid(grid);
  const result = moveLeft(transposed);
  return { grid: transposeGrid(result.grid), totalScore: result.totalScore, hasChanged: result.hasChanged };
};

export const moveDown = (grid) => {
  const transposed = transposeGrid(grid);
  const reversed = reverseRows(transposed);
  const result = moveLeft(reversed);
  const finalGrid = transposeGrid(reverseRows(result.grid));
  return { grid: finalGrid, totalScore: result.totalScore, hasChanged: result.hasChanged };
};

export const countZeros = (grid) => grid.flat().filter(cell => cell === 0).length;

export const hasWon = (grid) => {
  return grid.flat().some(cell => cell >= 2048);
};

export const canMove = (grid) => {
  if (countZeros(grid) > 0) return true;
  
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 3; j++) {
      if (grid[i][j] === grid[i][j + 1]) return true;
    }
  }
  
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 4; j++) {
      if (grid[i][j] === grid[i + 1][j]) return true;
    }
  }
  
  return false;
};

export const isGameOver = (grid) => {
  return !canMove(grid);
};
// Game logic utilities for 2048

export const initialGrid = () => Array(4).fill().map(() => Array(4).fill(0));

export const leftShiftRow = (row) => {
  let filtered = row.filter(num => num !== 0);
  for (let i = 0; i < filtered.length - 1; i++) {
    if (filtered[i] === filtered[i + 1]) {
      filtered[i] *= 2;
      filtered[i + 1] = 0;
    }
  }
  filtered = filtered.filter(num => num !== 0);
  while (filtered.length < 4) filtered.push(0);
  return filtered;
};

export const moveLeft = (grid) => grid.map(row => leftShiftRow([...row]));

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

export const countZeros = (grid) => grid.flat().filter(cell => cell === 0).length;
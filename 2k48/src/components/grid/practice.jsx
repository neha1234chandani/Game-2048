import React from 'react'
import './style.css'
// import { useState } from 'react'; 

// const [gridState, setGridState] = useState(
//   Array(4).fill().map(() => Array(4).fill(0))
// );

const row = new Array(4).fill(0);
console.log("row, ", row);

const array = new Array(4).fill(row);
console.log("array, ", array);

let grid = Array(4).fill().map(() => Array(4).fill(0));
console.log("grid", grid);

const grid2 = Array.from({ length: 4 }, () => Array(4).fill(0));
console.log("grid2", grid2);

const array2 = new Array(4).fill().map(() => [...row]);
console.log("array2", array2);

console.log(grid === grid2); // false
console.log(grid[0] === grid2[0]);
console.log(array === array2); // false
array[0][0] = 2;
console.log("array after change", array);
console.log("array2 after change", array2);

//count no of zeros in grid
const countZeros = (grid) => {
  let count = 0;
  for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid[i].length; j++) {
      if (grid[i][j] === 0) {
        count++;
      }
    }
  }
  return count;
}

console.log("countZeros(grid)", countZeros(grid));
console.log("countZeros(grid2)", countZeros(grid2));
console.log("countZeros(array)", countZeros(array));
console.log("countZeros(array2)", countZeros(array2));


//right shift 
function rightShift(){
const one = [2,2,4,0];

const secondstep = one.filter((num) => num !== 0);
console.log("secondstep", secondstep);

for (let i = secondstep.length-1; i > 0; i-- ){
    if(secondstep[i] === secondstep[i-1]){
        secondstep[i-1] += secondstep[i];
        secondstep[i] = 0; 
    }
}
console.log("thirdStep", secondstep)

//again remove zeroes 
const result = [...secondstep.filter(num => num !== 0)];
console.log("result",result)

while(result.length < one.length){
    result.unshift(0)
}
 console.log("final right shift result",result)

}

rightShift();
//left shift 

function leftShift(row){
// let row = [2, 0, 2, 4];

// Step 1: remove zeros
let filtered = row.filter((num) => num !== 0); // [2, 2, 4]

// Step 2: merge adjacent equal numbers
for (let i = 0; i < filtered.length - 1; i++) {
  if (filtered[i] === filtered[i + 1]) {
    filtered[i] = filtered[i] * 2; // merge
    filtered[i + 1] = 0; // mark next as empty
  }
}

// Step 3: remove zeros again
filtered = filtered.filter((num) => num !== 0); // [4,4]

// Step 4: pad with zeros to get back to length 4
while (filtered.length < 4) {
  filtered.push(0);
}

console.log(filtered); // [4, 4, 0, 0]
return filtered;

}
leftShift();

grid[0] = [2, 2, 4, 0];
grid[1] = [4, 0, 4, 4];
grid[2] = [2, 2, 2, 2];
grid[3] = [0, 0, 2, 2];



function addRandomTile(grid) {
  let emptyCells = [];
  for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid[i].length; j++) {
      if (grid[i][j] === 0) {
        emptyCells.push({ row: i, col: j });
      }
    }
  }
  if (emptyCells.length === 0) return grid; // No empty cells

  const randomIndex = Math.floor(Math.random() * emptyCells.length);
  const { row, col } = emptyCells[randomIndex];
  grid[row][col] = Math.random() < 0.9 ? 2 : 4; // 90% chance of 2, 10% chance of 4
  console.log(`Added ${grid[row][col]} at (${row}, ${col})`);
  return grid;
}

function transposeMatrix(matrix) {
  let newMatrix = new Array(4).fill().map(() => new Array(4).fill(0));
  for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[i].length; j++) {
      newMatrix[j][i] = matrix[i][j];
    }
  }
  return newMatrix;
}


function reverseRow(row) {
  return [...row].reverse();
}

function moveLeft(grid) {
  return grid.map(row => 
    leftShift([...row])
  );
}

function reverseRows(grid) {
  return grid.map(row => reverseRow(row));
}

const ArrayComponent = () => {
  return (
    <>
      <div>ArrayComponent</div>           
       <div className="grid">
        {grid.flat().map((cell, index) => (
          <div key={index} className="cell">
            {cell !== 0 ? cell : ""}
          </div>
        ))}
      </div>
      <div>Count of zeroes in a grid {countZeros(grid)}</div>
      <button onClick={() => {
        addRandomTile(grid);
        console.log("Grid after adding random tile:", grid);
      }}>
        Add Random Tile
      </button>
      <button onClick={()=>{
        let result = transposeMatrix(grid);
        console.log("Grid before transpose:", grid);
      result = transposeMatrix(grid);
        console.log("Grid after transpose:", result);
      }}>
        Transpose Grid
      </button>
      <button onClick = {() => {
        console.log("Original Row:", grid[0]);
       let reversedRow = reverseRow(grid[0]);
       console.log("Reversed Row:", reversedRow);
      }}>
        Reverse Row
      </button>
     <button onClick={() => {
  console.log("Grid before left shift", grid);
  grid = moveLeft(grid);
  console.log("Grid after left shift", grid);
}}>
  Left Shift
</button>

<button onClick={() => {
  console.log("Grid before right shift", grid);
  grid = reverseRows(grid);
  grid = moveLeft(grid);
  grid = reverseRows(grid);
  console.log("Grid after right shift", grid);
}}>
  Right Shift
</button>

<button onClick={() => {
  console.log("Grid before up shift", grid);
  grid = transposeMatrix(grid);
  grid = moveLeft(grid);
  grid = transposeMatrix(grid);
  console.log("Grid after up shift", grid);
}}>
  Up Shift
</button>

<button onClick={() => {
  console.log("Grid before down shift", grid);
  grid = transposeMatrix(grid);
  grid = reverseRows(grid);
  grid = moveLeft(grid);
  grid = reverseRows(grid);
  grid = transposeMatrix(grid);
  console.log("Grid after down shift", grid);
}}>
  Down Shift
</button>


    </>
  )
}

export default ArrayComponent;
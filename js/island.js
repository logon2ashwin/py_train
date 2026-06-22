let grid = [
  ["1","1","1","1","0"],
  ["1","1","0","1","0"],
  ["1","1","0","0","0"],
  ["0","0","0","0","0"]
]

let grid2 = [
  ["0", "0", "0"],
  ["0", "0", "0"],
  ["0", "0", "0"]
]

let grid3 = [
  ["1", "1", "1"],
  ["1", "1", "1"],
  ["1", "1", "1"]
]

let grid4 = [
  ["1", "0", "1"],
  ["0", "1", "0"],
  ["1", "0", "1"]
]

let grid5 = [
  ["1", "1", "1", "1"],
  ["0", "0", "0", "1"],
  ["1", "1", "0", "1"],
  ["1", "0", "0", "1"],
  ["1", "1", "1", "1"]
]

let grid6 = [
  ["1", "0", "0", "1", "1"],
  ["1", "0", "0", "0", "0"],
  ["0", "0", "1", "0", "0"],
  ["0", "0", "0", "0", "0"]
]

const checkAdjEls = (twoDimArray, x, y) => {
  let [ row, column ] = [ twoDimArray.length, twoDimArray[0].length ]
  
  // up
  if( x-1 >= 0 &&  parseInt(twoDimArray[x-1][y])) {
    twoDimArray[x-1][y] = 0
    checkAdjEls(twoDimArray, x-1, y)
  }
  // down
  if( x+1 < row && parseInt(twoDimArray[x+1][y])){
    twoDimArray[x+1][y] = 0
    checkAdjEls(twoDimArray, x+1, y)
  }
  // left
  if( y-1 >= 0 && parseInt(twoDimArray[x][y-1])){
    twoDimArray[x][y-1] = 0
    checkAdjEls(twoDimArray, x, y-1)
  }
  // right
  if( y+1 < column && parseInt(twoDimArray[x][y+1])){
    twoDimArray[x][y+1] = 0
    checkAdjEls(twoDimArray, x, y+1)
  }
}

const getIslandCount = (twoDimArray) => {

  let [ row, column ] = [ twoDimArray.length, twoDimArray[0].length ]
  let islandCount = 0;

  for (let i = 0; i < row; i++) {
    for (let j = 0; j < column; j++) {
      if(twoDimArray[i][j] == 1) {
        islandCount++;
        twoDimArray[i][j] == 0
        checkAdjEls(twoDimArray, i, j);
      }
    }
  }

  // console.log(twoDimArray);
  return islandCount;
}

console.log(1, getIslandCount(grid))
console.log(2, getIslandCount(grid2))
console.log(3, getIslandCount(grid3))
console.log(4, getIslandCount(grid4))
console.log(5, getIslandCount(grid5))
console.log(6, getIslandCount(grid6))
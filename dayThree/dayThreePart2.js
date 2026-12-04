const fs = require("fs");
const path = require("path");

const data = fs.readFileSync(
    path.join(__dirname, "input.txt"),
    "utf8"
);

const grid = data.trim().split(/\r?\n/);

let rows = grid.length;
let columns = grid[0].length;

let trees = [];
let totalSquares = 0;

for (let row = 0; row < rows; row++) {
    for (let col = 0; col < columns; col++) {
        if (grid[row][col] === "#") {
            trees.push([row, col]);
        }
    }
}

for (let i = 0; i < trees.length; i++) {

    for (let j = 0; j < trees.length; j++) {

        if (i === j) {
            continue;
        }

        let row1 = trees[i][0];
        let col1 = trees[i][1];

        let row2 = trees[j][0];
        let col2 = trees[j][1];

        let dr = row2 - row1;
        let dc = col2 - col1;

        let row3 = row1 + dc;
        let col3 = col1 - dr;

        let row4 = row2 + dc;
        let col4 = col2 - dr;

        if (
            row3 >= 0 && row3 < rows &&
            col3 >= 0 && col3 < columns &&
            row4 >= 0 && row4 < rows &&
            col4 >= 0 && col4 < columns
        ) {
            if (
                grid[row3][col3] === "#" &&
                grid[row4][col4] === "#"
            ) {
                totalSquares++;
            }
        }
    }
}

totalSquares = totalSquares / 4;

console.log("Total squares: " + totalSquares);
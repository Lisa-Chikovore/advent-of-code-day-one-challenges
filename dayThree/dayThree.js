const fs = require("fs");
const path = require("path");

const data = fs.readFileSync(
    path.join(__dirname, "input.txt"),
    "utf8"
);

const grid = data.trim().split(/\r?\n/);

let totalSquares = 0;

let rows = grid.length;
let columns = grid[0].length;

for (let row = 0; row < rows; row++) {

    for (let col = 0; col < columns; col++) {

        if (grid[row][col] === "#") {

            for (let size = 1; row + size < rows && col + size < columns; size++) {

                let topLeft = grid[row][col];
                let topRight = grid[row][col + size];
                let bottomLeft = grid[row + size][col];
                let bottomRight = grid[row + size][col + size];

                if (
                    topLeft === "#" &&
                    topRight === "#" &&
                    bottomLeft === "#" &&
                    bottomRight === "#"
                ) {
                    totalSquares++;
                }
            }
        }
    }
}

console.log("Total rows: " + rows);
console.log("Total columns: " + columns);
console.log("Total squares: " + totalSquares);
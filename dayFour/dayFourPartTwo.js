
const fs = require("fs");
const path = require("path");

const data = fs.readFileSync(
    path.join(__dirname, "input2.txt"),
    "utf8"
);

const barcode = data.replace(/\s+/g, "");

let totalInstructions = 0;

for (let size = 1; size <= barcode.length; size++) {

    let pattern = new Array(size).fill("?");
    let valid = true;

    for (let j = 0; j < barcode.length; j++) {

        let colour = barcode[j];
        let position = j % size;

        if (colour === "?") {
            continue;
        }

        if (pattern[position] === "?") {
            pattern[position] = colour;
        } else if (pattern[position] !== colour) {
            valid = false;
            break;
        }
    }

    if (valid === true) {
        totalInstructions = size;
        break;
    }
}

console.log("Barcode length: " + barcode.length);
console.log("Part 2 answer: " + totalInstructions);

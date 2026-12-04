const stringToParse='ggrrogvobgovroggbvrbgvogbbbgrbrbrbrbgoorggborbvbgggvrrbvovgboggbbororgrbovgbrrorrobrrobvrvrrgrbbbbrggorbrrggggrgobrvrgrggrorggrrgrrggrrrogorrrrrbobrrobrorvrovggvgobbrgrbogbrvrgobbbbrrgovrrbgrvvgvbggrrrrgbvggogorbrvrrobbrrrgvggogrogbboorrbbrbbbrgrrbrgorborrbvrrbrvbrrborbbrrvrrbbobrvbbgbrovrggogrrgbgvoobrbbrgborbgrvvgrrogrvgbobvvbvbgrgrggrobororooorrogrbgbobrvorgbroobbovrrrrbvrbbbbgrbrrrrogrgboobbbrrborgbboobgroorgorbrggogorvbbrgggvbrbvvbrbvrbbggbggrrrgorrgrooggbobbbovrgborgrbrobrogbbbbrrovggvbrbrovbbrggvrvbvrbbgrovrgggbbvoooggggggbobboorobrbvgrgroovoobrvgrrorgboorovbobbvobrgrobrrrrbgrgrbrbobbbrrovrvoogbvgrorvggogbrgrgvbvgobggrbgrbogrbobobgrggrrrgborggoobbovrgbobbvororbgggrbgbbbbobobborovbrbbbvgrrgobrorbbrboggvbbgbrbogvogorvrvrgovgrggrrvvgrggbgbborbrborbrbggogrbrgbgbvbbgorrrbovbbgogrgrroborborvgbrrgvggbrbgrgbbrrrroggbvobrbrgobgrrgvggrborrrvrgobrrgobvggvbobgbrrbgoogobgvobbrbovobgorrgbbgbbgrrrvbvbgrovgrrbovovgrrgogrvboroorvrbrbrorbgrrbrrobbovgvrrborrgvbbroorggvoggrgbrbggrgbbvggrgrgrbvoogrgrbrvgbvbovbgborrr'

const patternToFollow = "roygbv";
const frequency = {};

// Count each colour
for (let i = 0; i < stringToParse.length; i++) {
    let colour = stringToParse[i];

    if (frequency[colour] === undefined) {
        frequency[colour] = 1;
    } else {
        frequency[colour]++;
    }
}

let currentColour = "r";
let totalDistanceSofar = 0;
let rearrangedProgram = "";

for (let i = 0; i < stringToParse.length; i++) {

    let furthestColour = "";
    let furthestDistance = 0;

    for (let j = 0; j < patternToFollow.length; j++) {

        let nextColour = patternToFollow[j];

        if (frequency[nextColour] > 0) {

            let currentIndex = patternToFollow.indexOf(currentColour);
            let nextIndex = patternToFollow.indexOf(nextColour);

            let distance = nextIndex - currentIndex;

            if (distance <= 0) {
                distance = distance + 6;
            }

            if (distance > furthestDistance) {
                furthestDistance = distance;
                furthestColour = nextColour;
            }
        }
    }

    frequency[furthestColour]--;

    totalDistanceSofar += furthestDistance;

    rearrangedProgram += furthestColour;

    currentColour = furthestColour;
}

console.log("Rearranged program: " + rearrangedProgram);
console.log("Part 2 answer: " + totalDistanceSofar);
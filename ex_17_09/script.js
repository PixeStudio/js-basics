import fs from "node:fs";

const path = process.argv[2] || "../data/emails.txt";
const text = fs.readFileSync(path, "utf-8");

const lines = text.replace(/\r\n/g, "\n").split("\n");

function countsItems(arr) {
    const counts = new Map();
    for (const item of arr) {
        counts.set(item, (counts.get(item) || 0) + 1);
    }
    return counts;
}

const fromLines = lines.filter(l => l.startsWith("From "));
const emails = fromLines.map(l => l.trim().split(/\s+/)[1]);
const counts = countsItems(emails);

let bestKey = null;
let bestVal = 0;

for(const[k,v] of counts.entries()) {
    if (v > bestVal) {
        bestKey = k;
        bestVal = v;
    }
}
console.log(bestKey, bestVal);
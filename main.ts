import * as fs from "node:fs";

const names = fs.readdirSync("/input");
let inputName = "";
for (const name of names) {
  if (name.endsWith(".in")) {
    inputName = name;
    break;
  }
}
const data = fs.readFileSync("/input/" + inputName);
const chunks: Buffer[] = [];
const newline = Buffer.from([10]);
let start = 0;
while (start < data.length) {
  let end = data.indexOf(10, start);
  if (end === -1) end = data.length;
  let i = start;
  while (i < end && (data[i] === 32 || data[i] === 9 || data[i] === 13)) i++;
  if (i < end && data[i] === 123) {
    let keep = false;
    try {
      const value: unknown = JSON.parse(data.toString("utf8", start, end));
      keep = typeof value === "object" && value !== null && !Array.isArray(value);
    } catch {
      keep = false;
    }
    if (keep) {
      chunks.push(data.subarray(start, end));
      chunks.push(newline);
    }
  }
  start = end + 1;
}
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/" + inputName.slice(0, -3) + ".out", Buffer.concat(chunks));

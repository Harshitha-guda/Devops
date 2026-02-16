const fs = require("fs");

// Write to a file
fs.writeFileSync("demo.txt", "Hello File System");

// Read from a file
const data = fs.readFileSync("demo.txt", "utf8");
console.log(data);
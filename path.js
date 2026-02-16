const path = require("path");

const filePath = path.join(__dirname, "folder", "file.txt");

console.log("Directory Name:", path.dirname(filePath));
console.log("File Name:", path.basename(filePath));
console.log("Extension:", path.extname(filePath));
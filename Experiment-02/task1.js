const fs = require("fs");

const fileName = "student.txt";

// Create file
fs.writeFileSync(fileName, "Hello Gavish, welcome to Node.js FS Module.");
console.log("File created successfully.");

// Read file
let data = fs.readFileSync(fileName, "utf8");
console.log("File Content:", data);

// Update file
fs.appendFileSync(fileName, "\nThis file has been updated.");
console.log("File updated successfully.");

// Read updated file
data = fs.readFileSync(fileName, "utf8");
console.log("Updated Content:", data);

// Delete file
fs.unlinkSync(fileName);
console.log("File deleted successfully.");

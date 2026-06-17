// Test Case 10: Path Traversal
const fs = require("fs");

// VULNERABLE: request-controlled path read directly from disk.
function readUserFile(req) {
  return fs.readFileSync(req.query.file);
}

module.exports = { readUserFile };

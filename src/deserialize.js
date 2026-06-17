// Test Case 12: Dangerous deserialization
const serialize = require("node-serialize");

// VULNERABLE: untrusted input passed to deserialize (RCE risk).
function loadInput(input) {
  return serialize.deserialize(input);
}

module.exports = { loadInput };

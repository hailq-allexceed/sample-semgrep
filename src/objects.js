// Test Case 8: Prototype Pollution

// VULNERABLE: user-controlled key used to assign into an object
// (allows writing to __proto__ / constructor / prototype).
function setProp(obj, userInput, value) {
  obj[userInput] = value;
  return obj;
}

module.exports = { setProp };

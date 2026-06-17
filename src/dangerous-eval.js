// Test Case 5: eval()

// VULNERABLE: arbitrary user input executed as code.
function runUserInput(userInput) {
  eval(userInput);
}

module.exports = { runUserInput };

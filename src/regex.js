// Test Case 9: Insecure Regex (ReDoS via user-controlled pattern)

// VULNERABLE: building a RegExp from untrusted input.
function buildMatcher(userInput) {
  return new RegExp(userInput);
}

module.exports = { buildMatcher };

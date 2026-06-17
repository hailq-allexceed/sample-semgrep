// Test Case 7: Weak Random

// VULNERABLE: Math.random() is not cryptographically secure.
function generateToken() {
  return Math.random().toString(36).slice(2);
}

module.exports = { generateToken };

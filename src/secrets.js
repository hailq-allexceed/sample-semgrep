// Test Case 3 & 4: Hardcoded Secrets

// VULNERABLE: hardcoded password literal.
const password = "123456";

// VULNERABLE: hardcoded API key literal.
const API_KEY = "sk-test-xxxxxxxx";

module.exports = { password, API_KEY };

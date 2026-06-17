// Test Case 11: JWT verify with expiration disabled
const jwt = require("jsonwebtoken");

const secret = "my-secret";

// VULNERABLE: ignoreExpiration disables token expiry checks.
function verifyToken(token) {
  return jwt.verify(token, secret, {
    ignoreExpiration: true,
  });
}

module.exports = { verifyToken };

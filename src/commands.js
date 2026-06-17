// Test Case 2 & 6: Command Injection
const { exec } = require("child_process");

// VULNERABLE: `host` is concatenated into a shell command.
function pingHost(host) {
  exec("ping " + host);
}

// VULNERABLE: request body is passed straight to the shell.
function runUserCommand(req) {
  exec(req.body.cmd);
}

module.exports = { pingHost, runUserCommand };

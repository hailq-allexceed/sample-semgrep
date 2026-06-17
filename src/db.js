// Test Case 1: SQL Injection
const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  database: "app",
});

// VULNERABLE: user-controlled `id` is concatenated directly into the SQL string.
function getUserById(id) {
  return db.query("SELECT * FROM users WHERE id=" + id);
}

module.exports = { db, getUserById };

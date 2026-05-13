// This file sets up our database (a simple .db file)
const Database = require('better-sqlite3');

// Creates auth.db file automatically if it doesn't exist
const db = new Database('auth.db');

// Create users table (like a spreadsheet with columns)
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT DEFAULT 'user',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

console.log(' Database ready!');

module.exports = db;
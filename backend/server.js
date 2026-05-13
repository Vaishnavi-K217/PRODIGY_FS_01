require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());                          // Parse JSON requests
app.use(express.static(path.join(__dirname, '../frontend'))); // Serve HTML files

// Routes
app.use('/api/auth', require('./routes/auth'));

// Serve frontend pages
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

app.listen(PORT, () => {
  console.log(` Server running at http://localhost:${PORT}`);
});
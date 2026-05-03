import express from 'express';
import db from '../db.js';
const router = express.Router();

// Register
router.post('/register', (req, res) => {
  const { name, email, password } = req.body;
  const q = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';
  db.query(q, [name, email, password], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'User registered' });
  });
});

// Login
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  const q = 'SELECT * FROM users WHERE email = ? AND password = ?';
  db.query(q, [email, password], (err, results) => {
    if (err) return res.status(500).json(err);
    if (results.length > 0) {
      res.json({ message: 'Login successful', user: results[0] });
    } else {
      res.status(401).json({ message: 'Invalid credentials' });
    }
  });
});

export default router;

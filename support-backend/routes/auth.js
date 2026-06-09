import express from 'express';

import User from '../models/User.js';

const router = express.Router();
const JWT_SECRET = 'your_jwt_secret'; // Change this in production

// Register
router.post('/register', async (req, res) => {
  try {
    const { name, department, year, rollNumber, password } = req.body;
    if (!name || !department || !year || !rollNumber || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    const existingUser = await User.findOne({ rollNumber });
    if (existingUser) {
      return res.status(409).json({ message: 'User already exists' });
    }
    // Store password as plain text (not secure, for demo only)
    const user = new User({ name, department, year, rollNumber, password });
    await user.save();
    res.status(201).json({ message: 'User registered successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { rollNumber, password } = req.body;
    if (!rollNumber || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    // Login by rollNumber
    const user = await User.findOne({ rollNumber });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    // Compare plain text passwords
    if (user.password !== password) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    res.json({ user: { id: user._id, name: user.name, rollNumber: user.rollNumber, department: user.department, year: user.year } });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

export default router;

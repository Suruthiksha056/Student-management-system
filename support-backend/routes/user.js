import express from 'express';
import User from '../models/User.js';

const router = express.Router();

// GET /api/user/by-roll/:rollNumber
router.get('/by-roll/:rollNumber', async (req, res) => {
  try {
    const user = await User.findOne({ rollNumber: req.params.rollNumber });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/user/all
router.get('/all', async (req, res) => {
  try {
    // Only return users with all required registration fields
    const users = await User.find({
      name: { $exists: true, $ne: '' },
      department: { $exists: true, $ne: '' },
      year: { $exists: true, $ne: '' },
      rollNumber: { $exists: true, $ne: '' },
      password: { $exists: true, $ne: '' }
    });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;

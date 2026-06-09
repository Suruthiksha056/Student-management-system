import express from 'express';
import Ticket from '../models/Ticket.js';

const router = express.Router();

// Student: Raise a ticket
router.post('/raise', async (req, res) => {
  try {
    const { issueType, description, priority, studentRoll } = req.body;
    if (!issueType || !description || !priority || !studentRoll) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    const ticket = new Ticket({ issueType, description, priority, studentRoll });
    await ticket.save();
    res.status(201).json({ message: 'Ticket raised successfully', ticket });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Admin: Get all tickets
router.get('/all', async (req, res) => {
  try {
    const tickets = await Ticket.find().sort({ createdAt: -1 });
    res.json({ tickets });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Admin: Update ticket status/priority
router.patch('/:id', async (req, res) => {
  try {
    const { status, priority } = req.body;
    const update = {};
    if (status) update.status = status;
    if (priority) update.priority = priority;
    const ticket = await Ticket.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!ticket) return res.status(404).json({ message: 'Ticket not found' });
    res.json({ message: 'Ticket updated', ticket });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Student: Get all tickets by roll number
router.get('/student/:rollNumber', async (req, res) => {
  try {
    const { rollNumber } = req.params;
    const tickets = await Ticket.find({ studentRoll: rollNumber }).sort({ createdAt: -1 });
    res.json({ tickets });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

export default router;

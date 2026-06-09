import express from 'express';
import DocumentRequest from '../models/DocumentRequest.js';
import User from '../models/User.js';

const router = express.Router();

// POST /api/document-request
// Student submits a new document request
router.post('/', async (req, res) => {
  try {
    const { studentId, documentType, reason } = req.body;
    if (!studentId || !documentType) {
      return res.status(400).json({ message: 'studentId and documentType are required.' });
    }
    // Validate student exists
    const student = await User.findById(studentId);
    if (!student) {
      return res.status(404).json({ message: 'Student not found.' });
    }
    const newRequest = new DocumentRequest({
      student: studentId,
      documentType,
      reason
    });
    await newRequest.save();
    res.status(201).json(newRequest);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/document-request
// Admin fetches all document requests
router.get('/', async (req, res) => {
  try {
    const requests = await DocumentRequest.find().populate('student', 'username rollNumber email');
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PATCH /api/document-request/:id
// Admin approves/rejects a request
router.patch('/:id', async (req, res) => {
  try {
    const { status, adminRemarks } = req.body;
    if (!['Approved', 'Rejected', 'Pending'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status.' });
    }
    const updated = await DocumentRequest.findByIdAndUpdate(
      req.params.id,
      { status, adminRemarks },
      { new: true }
    );
    if (!updated) {
      return res.status(404).json({ message: 'Request not found.' });
    }
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;

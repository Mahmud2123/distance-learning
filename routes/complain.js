const express = require('express');
const router = express.Router();
const { Complaint } = require('../models/complainModel');

// Get all complaints
router.get('/', async (req, res) => {
  try {
    const complaints = await Complaint.findAll();
    res.json(complaints);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching complaints' });
  }
});

// Create a complaint
router.post('/', async (req, res) => {
  const { user, content, status } = req.body;
  try {
    const newComplaint = await Complaint.create({ user, content, status });
    res.json(newComplaint);
  } catch (error) {
    res.status(500).json({ message: 'Error creating complaint' });
  }
});

// Update a complaint status
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  try {
    const complaint = await Complaint.findByPk(id);
    if (!complaint) return res.status(404).json({ message: 'Complaint not found' });

    complaint.status = status;
    await complaint.save();
    res.json(complaint);
  } catch (error) {
    res.status(500).json({ message: 'Error updating complaint' });
  }
});

// Delete a complaint
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const complaint = await Complaint.findByPk(id);
    if (!complaint) return res.status(404).json({ message: 'Complaint not found' });

    await complaint.destroy();
    res.json({ message: 'Complaint deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting complaint' });
  }
});

module.exports = router;

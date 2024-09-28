const express = require('express');
const router = express.Router();
const { Forum } = require('../models/forumModel');

// Get all forums
router.get('/', async (req, res) => {
  try {
    const forums = await Forum.findAll();
    res.json(forums);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching forums' });
  }
});

// Create a forum
router.post('/', async (req, res) => {
  const { title, description } = req.body;
  try {
    const newForum = await Forum.create({ title, description });
    res.json(newForum);
  } catch (error) {
    res.status(500).json({ message: 'Error creating forum' });
  }
});

// Update a forum
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { title, description } = req.body;
  try {
    const forum = await Forum.findByPk(id);
    if (!forum) return res.status(404).json({ message: 'Forum not found' });

    forum.title = title;
    forum.description = description;
    await forum.save();
    res.json(forum);
  } catch (error) {
    res.status(500).json({ message: 'Error updating forum' });
  }
});

// Delete a forum
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const forum = await Forum.findByPk(id);
    if (!forum) return res.status(404).json({ message: 'Forum not found' });

    await forum.destroy();
    res.json({ message: 'Forum deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting forum' });
  }
});

module.exports = router;

const express = require('express');
const router = express.Router();
const { Chat, User } = require('../models/chatModel');

// Get all chats
router.get('/', async (req, res) => {
  try {
    const chats = await Chat.findAll({ include: User });
    res.json(chats);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching chats' });
  }
});

// Create a chat
router.post('/', async (req, res) => {
  const { users, messages } = req.body;
  try {
    const newChat = await Chat.create({ users, messages });
    res.json(newChat);
  } catch (error) {
    res.status(500).json({ message: 'Error creating chat' });
  }
});

// Update a chat
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { messages } = req.body;
  try {
    const chat = await Chat.findByPk(id);
    if (!chat) return res.status(404).json({ message: 'Chat not found' });

    chat.messages = messages;
    await chat.save();
    res.json(chat);
  } catch (error) {
    res.status(500).json({ message: 'Error updating chat' });
  }
});

// Delete a chat
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const chat = await Chat.findByPk(id);
    if (!chat) return res.status(404).json({ message: 'Chat not found' });

    await chat.destroy();
    res.json({ message: 'Chat deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting chat' });
  }
});

module.exports = router;

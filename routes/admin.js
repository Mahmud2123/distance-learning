const express = require('express');
const router = express.Router();
const { User, Admin, Course, Forum, Chat, Complaint } = require('../models');
const adminAuth = require('../middlewares/authenticate'); // Import the admin auth middleware

// Get stats for admin dashboard (protected route)
router.get('/stats', adminAuth, async (req, res) => {
  try {
    const stats = {
      users: await User.count(),
      courses: await Course.count(),
      forums: await Forum.count(),
      chats: await Chat.count(),
      complaints: await Complaint.count(),
    };
    res.json(stats);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Error fetching stats' });
  }
});

// Get all users (protected route)
router.get('/users', async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: ['id', 'username', 'email', 'profilePhoto', 'phone', 'fullname', 'isVerified'],
    });
    res.json(users);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Error fetchin g users' });
  }
});

// Get all admins (protected route)
router.get('/admins', async (req, res) => {
  try {
    const admins = await Admin.findAll();
    //  attributes: ['id', 'username', 'password'],
  
    res.json(admins);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Error fetching admins' });
  }
});

module.exports = router;

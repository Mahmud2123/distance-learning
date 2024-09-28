const { User } = require('../models');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');

// Registration Logic
exports.register = async (req, res) => {
  const { fullname, username, email, password, phone } = req.body;
  const profilePhoto = req.file ? `/uploads/${req.file.filename}` : null;

  // Validate email format
 const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  if (!validateEmail(email)) {
    return res.status(400).json({ message: 'Invalid email format. Ensure it contains special characters.' });
  }

  // Validate password strength
  const checkPasswordStrength = (password) => {
    // Password must be at least 8 characters, include a number, letter, and special character
    const strongPasswordRegex = /^(?=.*[a-zA-Z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/;
    return strongPasswordRegex.test(password);
  };
  if (!checkPasswordStrength(password)) {
    return res.status(400).json({ message: 'Password is too weak. Must include letters, numbers, and special characters.' });
  }

  try {
    const existingUser = await User.findOne({ where: { email } });

    if (existingUser) {
      return res.status(400).json({ message: 'Email already exists.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      fullname,
      username,
      email,
      password: hashedPassword,
      phone,
      profilePhoto,
    });

    return res.status(201).json({ message: 'User registered successfully', user: newUser });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: 'Server error', error });
  }
};




// In your authController.js
exports.login = async (req, res) => {
    try {
      const { email, password } = req.body;
      const user = await User.findOne({ where: { email } });
      
      if (!user) {
        return res.status(400).json({ message: 'Email does not exist' });
      }
  
      // Check password
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(400).json({ message: 'Incorrect password' });
      }
  
      // Generate token and send success response
      const token = jwt.sign({ id: user.id }, 'iYmXKFHzqK4uwETQ_hAL9Le3lm5EB2WPE58uV-3WFxiSYt5lArbiUmQVRh1uPsxK' );
      res.json({
        message: 'Logged in successfully',
        token,
        user: user
      });
        
    } catch (error) {
        console.log(error);
        

      res.status(500).json({ message: 'Server error' });
    }
  };
  
  





  

const verifyEmail = async (req, res) => {
    const { token } = req.params;
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findByPk(decoded.userId);
      if (!user) {
        return res.status(400).json({ error: 'Invalid token' });
      }
      user.isVerified = true;
      await user.save();
      res.status(200).json({ message: 'Email verified successfully' });
    } catch (error) {
      res.status(500).json({ error: 'Verification failed' });
    }
  };


const { User } = require('../models');
const bcrypt = require('bcryptjs');
const validator = require('validator')
 exports.getProfile = async (req, res) => {
  try {
    console.log("User def",User);
    
    const user = await User.findByPk(req.user.id, { attributes: { exclude: ['password'] } });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
};


exports.update = async (req, res) => {
  try {
    const { id, fullName, username, email, phone, currentPassword, newPassword } = req.body;

    // Validate required fields
    if (!username || !email) {
      return res.status(400).json({ error: 'Username and Email are required.' });
    }

    // Validate email
    if (!validator.isEmail(email)) {
      return res.status(400).json({ error: 'Invalid email format.' });
    }

    // Validate password strength (if changing password)
    if (newPassword && !validator.isStrongPassword(newPassword)) {
      return res.status(400).json({
        error: 'Password must be at least 8 characters long and contain a mix of letters, numbers, and symbols.'
      });
    }

    const user = await User.findByPk(id);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found.' });
    }

    // Validate current password if the user is trying to change the password
    if (currentPassword && newPassword) {
      const isMatch = await bcrypt.compare(currentPassword, user.password);
      if (!isMatch) {
        return res.status(400).json({ error: 'Incorrect current password.' });
      }

      // Hash and update the new password
      const hashedPassword = await bcrypt.hash(newPassword, 10);
      user.password = hashedPassword;
    }

    // Update fields
    user.fullName = fullName || user.fullName;
    user.username = username || user.username;
    user.email = email || user.email;
    user.phone = phone || user.phone;

    // Update profile photo if uploaded
    if (req.file) {
      user.profilePhoto = `/uploads/${req.file.filename}`;
    }

    // Save updated user information
    await user.save();

    return res.json({ message: 'Profile updated successfully.', user });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: 'Server error.' });
  }
};

  
// utils/validation.js
exports.validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };
  
  exports.checkPasswordStrength = (password) => {
    // Password must be at least 8 characters, include a number, letter, and special character
    const strongPasswordRegex = /^(?=.*[a-zA-Z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/;
    return strongPasswordRegex.test(password);
  };
  
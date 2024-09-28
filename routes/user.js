const express = require('express');
const { getProfile, updateProfile, update } = require('../controllers/userController');
const authenticate = require('../middlewares/authenticate');

const router = express.Router();

router.get('/', getProfile);
router.put('/profile/update', update);

module.exports = router;
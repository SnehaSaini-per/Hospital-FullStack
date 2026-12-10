const express = require('express');
const router = express.Router();

const { signup, login, getprofile } = require('../controllers/PatientController');
const authMiddleware = require('../middleware/authMiddleware');

// Signup API
router.post('/signup', signup);

// Login API
router.post('/login', login);
router.get('/profile', authMiddleware, getprofile);

module.exports = router;

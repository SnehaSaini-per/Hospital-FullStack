const express = require('express');
const router = express.Router();

const { signup, login } = require('../controllers/PatientController');

// Signup API
router.post('/signup', signup);

// Login API
router.post('/login', login);
router.get("/profile" )

module.exports = router;

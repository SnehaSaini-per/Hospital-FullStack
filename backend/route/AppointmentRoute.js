const express = require('express');
const router = express.Router();
const { bookAppointment } = require('../controllers/AppointmentController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/book', authMiddleware, bookAppointment);

module.exports = router;

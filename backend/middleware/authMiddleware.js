
const jwt = require('jsonwebtoken');
const Patient = require('../models/Patient');

const authMiddleware = async (req, res, next) => {

    try {

        // Get token from request header
        const token = req.headers.authorization?.split(' ')[1];

        if (!token) {
            return res.status(401).json({
                message: "Please login first"
            });
        }

        // Verify token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Find patient
        const patient = await Patient.findById(decoded.id);

        if (!patient) {
            return res.status(404).json({
                message: "Patient not found"
            });
        }

        req.patient = patient;

        next();

    } catch (error) {

        res.status(401).json({
            message: "Invalid or expired token"
        });

    }
};

module.exports = authMiddleware;

const Patient = require('../models/Patient');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// SIGNUP
const signup = async (req, res) => {
    try {
        const {
            fullName, email, phone,
            dob, gender, address, password
        } = req.body;

        // Check existing patient
        const existingPatient = await Patient.findOne({ email });

        if (existingPatient) {
            return res.status(400).json({
                message: "Email already registered"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create patient
        const newPatient = new Patient({
            fullName,
            email,
            phone,
            dob,
            gender,
            address,
            password: hashedPassword
        });

        // Save in MongoDB
        await newPatient.save();

        // Generate token
        const token = jwt.sign(
            { id: newPatient._id },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        res.status(201).json({
            message: "Signup Successful",
            token,
            patient: {
                id: newPatient._id,
                fullName: newPatient.fullName,
                email: newPatient.email
            }
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// LOGIN
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const patient = await Patient.findOne({ email });

        if (!patient) {
            return res.status(404).json({
                message: "Patient not found"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            patient.password
        );

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid Password"
            });
        }

        const token = jwt.sign(
            { id: patient._id },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        res.json({
            message: "Login Successful",
            token,
            patient: {
                id: patient._id,
                fullName: patient.fullName,
                email: patient.email
            }
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
async function getprofile(req, res) {
    try {
        const patient = req.patient;
        if (!patient) {
            return res.status(404).json({ message: 'Patient not found' });
        }
        return res.json({
            patient: {
                id: patient._id,
                fullName: patient.fullName,
                email: patient.email,
                phone: patient.phone,
                dob: patient.dob,
                gender: patient.gender,
                address: patient.address
            }
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}
module.exports = { signup, login, getprofile };

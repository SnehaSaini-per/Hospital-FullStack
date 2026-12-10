
const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({

    fullName: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    phone: {
        type: String,
        required: true
    },

    dob: {
        type: String
    },

    gender: {
        type: String
    },

    address: {
        type: String
    },

    password: {
        type: String,
        required: true
    }

});

const Patient = mongoose.model('Patient', patientSchema);

module.exports = Patient;

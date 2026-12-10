const mongoose = require('mongoose');
const appointmentSchema = new mongoose.Schema({
    patient: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Patient',
        required: true
    },

    department: {
        type: String,
        required: true
    },

    doctor: {
        type: String,
        required: true
    },

    appointmentDate: {
        type: Date,
        required: true
    },

    appointmentTime: {
        type: String,
        required: true
    },
    reason: {
        type: String,
        required: true
    }
}, { timestamps: true });

const Appointment = mongoose.model(
    'Appointment',
    appointmentSchema
);
module.exports = Appointment;

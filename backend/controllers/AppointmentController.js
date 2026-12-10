
const Appointment = require('../models/Appointment');

// BOOK APPOINTMENT
//create the async function
const bookAppointment = async (req, res) => {

    try {
        const {
            department,
            doctor,
            appointmentDate,
            appointmentTime,
            reason
        } = req.body;

        const newAppointment = new Appointment({

            patient: req.patient._id,
            department,
            doctor,
            appointmentDate,
            appointmentTime,
            reason
        });

        await newAppointment.save();

        res.status(201).json({
            message: "Appointment Booked Successfully!",
            appointment: newAppointment
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

module.exports = { bookAppointment };

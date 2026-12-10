const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const appointmentRoutes = require('./route/AppointmentRoute');
const connectDB = require('./config/db');
const patientRoutes = require('./route/PatientRoute');
const chatRoutes = require('./route/ChatRoute');

dotenv.config();

const app = express();
// Middleware
app.use(cors({
    origin: 'http://localhost:5173'
}));

app.use(express.json());

// Database connection
connectDB();

// Patient routes
app.use('/api/patient', patientRoutes);
app.use('/api/appointment', appointmentRoutes);
app.use('/api/chat', chatRoutes);

// Test route
app.get('/', (req, res) => {
    res.send("MediCare Backend is Running");
});

// Start server
const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

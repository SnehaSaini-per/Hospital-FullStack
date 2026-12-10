import React from 'react'
import { useNavigate } from 'react-router-dom'

const Form_book_appt = () => {
    const navigate = useNavigate()
const handleBookAppointment = () => {

    const token = localStorage.getItem("token");

    if (token) {
        navigate("/Form_book_appt");
    }
    else {
        alert("Please login or create an account first!");
        navigate("/Login");
    }

};
const handleAppointment = async (e) => {

    e.preventDefault();

    // Get login token
    const token = localStorage.getItem("token");

    if (!token) {
        alert("Please login first!");
        navigate("/Login");
        return;
    }

    const formData = new FormData(e.currentTarget);

    const appointmentData = {
        department: formData.get("department"),
        doctor: formData.get("doctor"),
        appointmentDate: formData.get("appointmentDate"),
        appointmentTime: formData.get("appointmentTime"),
        reason: formData.get("reason")
    };

    try {

        const response = await fetch(
            "http://localhost:2000/api/appointment/book",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(appointmentData)
            }
        );

        const data = await response.json();

        if (!response.ok) {
            alert(data.message);
            return;
        }

        alert("Appointment Booked Successfully!");

        e.target.reset();

    } catch (error) {

        console.log(error);
        alert("Server connection failed!");

    }
};

    return (
        <>
        <section className='Form_appointment'>
            <div className='container'>
            <div className='appt-head'>
                <span>Schedule Your Visit</span>
                <h3>Book Your Appointment</h3>
            </div>

            <div className="container d-flex justify-content-center mt-4 mb-5">
                <form  onSubmit={handleAppointment} className="w-50">

                    <div className="mb-3">
                        <label className="form-label" style={{ color: 'rgb(93, 201, 201)' }}>Full Name</label>
                        <input
                            type="text"
                            
                            className="form-control"
                            placeholder="Enter your name"
                        /> <br />
                    </div>

                    <div className="mb-3">
                        <label className="form-label" style={{ color: 'rgb(93, 201, 201)' }}>Email Address</label>
                        <input
                            type="email"
                            className="form-control"
                            placeholder="Enter your email"
                        />  <br />
                    </div>

                    <div className="mb-3">
                        <label className="form-label" style={{ color: 'rgb(93, 201, 201)' }}>Phone Number</label>
                        <input
                            type="tel"
                            className="form-control"
                            placeholder="Enter your number"
                        />  <br />
                    </div>

                    <div className="mb-3">
                        <label className="form-label" style={{ color: 'rgb(93, 201, 201)' }}>Select Department</label><br />
                        <select name='department' className="form-select">
                            <option value="">Choose a department</option>
                            <option>Cardiology</option>
                            <option>Neurology</option>
                            <option>Orthopedics</option>
                            <option>Dermatology</option>
                            <option>Dentistry</option>
                            <option>Ophthalmology</option>
                            <option>General Medicine</option>
                        </select>  <br />
                    </div>

                    <div className="mb-3">
                        <br /><label className="form-label" style={{ color: 'rgb(93, 201, 201)' }}>Select Doctor</label> <br />
                        <select name='doctor' className="form-select">
                            <option value="">Choose your doctor</option>
                            <option>Dr. John Smith</option>
                            <option>Dr. Emily Johnson</option>
                            <option>Dr. Michael Brown</option>
                        </select>
                        <br />
                    </div>

                    <div className="mb-3">
                        <br /> <label className="form-label" style={{ color: 'rgb(93, 201, 201)' }}>Appointment Date</label>
                        <input
                            type="date"
                            name='appointmentDate'
                            className="form-control"
                        />  <br />
                    </div>

                    <div className="mb-3">
                        <label className="form-label" style={{ color: 'rgb(93, 201, 201)' }}>Appointment Time</label>
                        <input
                            type="time"
                            name='appointmentTime'
                            className="form-control"
                        />  <br />
                    </div>

                    <div className="mb-3">
                        <label className="form-label" style={{ color: 'rgb(93, 201, 201)' }}>Reason for Appointment</label>
                        <textarea
                            className="form-control"
                            rows="3"
                            name='reason'
                            placeholder="Briefly describe your problem"
                        ></textarea>  <br />
                    </div>
                    <div className='appt-btn'>
                        <div className="text-center">
                            <button onClick={handleBookAppointment} type="submit"  className="btn btn-primary">
                                Book Appointment
                            </button>
                        </div>

                        <div className="text-center">
                            <button onClick={() => navigate('/Index')} type="button" className="btn btn-primary">
                                Go Back
                            </button>
                        </div>
                    </div>

                </form>
            </div>
            </div>
            </section>
        </>
    )
}
export default Form_book_appt

import React from 'react'
import { useNavigate, Link } from 'react-router-dom'

const Signup = () => {

    const navigate = useNavigate()

    const handleSignup = async (e) => {
        e.preventDefault()

        const formData = new FormData(e.currentTarget)

        const password = formData.get("password")
        const confirmPassword = formData.get("confirmPassword")

        // Check password
        if (password !== confirmPassword) {
            alert("Passwords do not match!")
            return
        }

        // Collect form data
        const patientData = {
            fullName: formData.get("fullName"),
            email: formData.get("email"),
            phone: formData.get("phone"),
            dob: formData.get("dob"),
            gender: formData.get("gender"),
            address: formData.get("address"),
            password: password
        }

        try {

            const response = await fetch(
                "http://localhost:2000/api/patient/signup",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(patientData)
                }
            )

            const data = await response.json()

            if (!response.ok) {
                alert(data.message)
                return
            }

            // Save token and patient details
            localStorage.setItem("token", data.token)

            localStorage.setItem(
                "patient",
                JSON.stringify(data.patient)
            )

            alert("Signup Successful!")

            navigate('/Form_book_appt')

        } catch (error) {

            console.log(error)
            alert("Server connection failed!")

        }
    }

    return (
        <>
            <section className="signup">

                <div className="container">

                    <div className="signup-head text-center mt-4">
                        <h2>Create Patient Account</h2>
                        <p>Join MediCare for better healthcare services.</p>
                    </div>

                    <div className="d-flex justify-content-center mt-4 mb-5">

                        <form className="w-50" onSubmit={handleSignup}>

                            <div className="mb-3">
                                <label className="form-label">Full Name</label>
                                <input
                                    type="text"
                                    name="fullName"
                                    className="form-control"
                                    placeholder="Enter your full name"
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    className="form-control"
                                    placeholder="Enter your email"
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Phone Number</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    className="form-control"
                                    placeholder="Enter your phone number"
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Date of Birth</label>
                                <input
                                    type="date"
                                    name="dob"
                                    className="form-control"
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Gender</label>
                                <select
                                    name="gender"
                                    className="form-select"
                                    required
                                >
                                    <option value="">Select Gender</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Address</label>
                                <textarea
                                    name="address"
                                    className="form-control"
                                    rows="2"
                                    placeholder="Enter your address"
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Password</label>
                                <input
                                    type="password"
                                    name="password"
                                    className="form-control"
                                    placeholder="Create password"
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Confirm Password</label>
                                <input
                                    type="password"
                                    name="confirmPassword"
                                    className="form-control"
                                    placeholder="Confirm password"
                                    required
                                />
                            </div>

                            <div className="text-center">
                                <button
                                    type="submit"
                                    className="btn btn-primary w-100"
                                >
                                    Create Account
                                </button>
                            </div>

                            <p className="text-center mt-3">
                                Already have an account?
                                <Link to="/Login"> Log In</Link>
                            </p>

                        </form>

                    </div>

                </div>

            </section>
        </>
    )
}
export default Signup

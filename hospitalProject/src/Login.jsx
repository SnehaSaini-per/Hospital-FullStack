import React from "react";
import { useNavigate, Link } from "react-router-dom";
const Login = () => {
    const navigate = useNavigate()
    const handleSbmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const loginData = {
        email: formData.get("email"),
        password: formData.get("password")
    };

    try {
        const response = await fetch(
            "http://localhost:2000/api/patient/login",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(loginData)
            }
        );

        const data = await response.json();

        if (!response.ok) {
            alert(data.message);
            return;
        }

        // Save login details
        localStorage.setItem("token", data.token);

        localStorage.setItem(
            "patient",
            JSON.stringify(data.patient)
        );

        alert("Login Successful!");

        navigate("/Form_book_appt");

    } catch (error) {
        console.log(error);
        alert("Server connection failed!");
    }
};
    return (
        <>
            <section className="login">
                <div className="container">
                    <div className="login-head text-center mt-4">
                        <h4>Welcome Back!</h4>
                        <p>Login to access your patient account</p>
                    </div>
                    <div className="d-flex justify-content-center mt-4 mb-5">
                        <form className='w-50' onSubmit={handleSbmit}>
                            <div className="mb-3">
                                <label className="form-label"> Email</label>
                                <input type="email" name="email" className="form-control" placeholder="Enter your email" required />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Password</label>
                                <input type="text" name="password" className="form-control" placeholder="Enter your password" required />
                            </div>
                            <div className="mb-3">
                                <button type="submit" className="btn btn-primary w-100">submit</button>
                            </div>
                            <div className="text-center mb-3">
                                New to MediCare?
                                <Link to='/Signup'>Create an account</Link>
                            </div>
                        </form>
                    </div>
                </div>
            </section>
        </>
    )
}
export default Login
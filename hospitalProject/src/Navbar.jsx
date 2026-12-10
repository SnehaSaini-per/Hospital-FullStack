
import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
    return (
        <nav className="navbar navbar-expand bg-white">
            <div className="container">

                <NavLink to="/" className="navbar-brand">
                    <h3> MediCare</h3>
                </NavLink>

                <ul className="navbar-nav">
                    <li><NavLink to="/" className="nav-link">Home</NavLink></li>
                    <li><NavLink to="/About" className="nav-link">About</NavLink></li>
                    <li><NavLink to="/Services" className="nav-link">Services</NavLink></li>
                    <li><NavLink to="/Departments" className="nav-link">Departments</NavLink></li>
                    <li><NavLink to="/Doctors" className="nav-link">Doctor</NavLink></li>
                    <li><NavLink to="/Contact" className="nav-link">Contact</NavLink></li>
                </ul>

                <NavLink to="/Signup" className="nav-appointment">
                    Sign-up
                </NavLink>
                 <NavLink to="/Login" className="nav-appointment">
                    Login
                </NavLink>

                <NavLink to="/Signup" className="nav-appointment">
                    Book Appointment
                </NavLink>

            </div>
        </nav>
    )
}

export default Navbar

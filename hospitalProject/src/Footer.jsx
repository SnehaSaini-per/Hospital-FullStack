
import React from "react";
import { NavLink } from "react-router-dom";

const Footer = () => {
    return (
        <>
            <section className="footer">
                <div className="container">

                    <div className="footer-main">

                        <div className="footer-sec1">
                            <h3>MediCare</h3>
                            <p>
                                MediCare provides trusted medical services
                                with advanced technology and expert doctors.
                            </p>
                        </div>

                        <div className="footer-sec2">
                            <h3>Quick Links</h3>

                            <ul>
                                <li><NavLink to="/About">› About Us</NavLink></li>
                                <li><NavLink to="/Services">› Services</NavLink></li>
                                <li><NavLink to="/Departments">› Departments</NavLink></li>
                                <li><NavLink to="/Doctors">› Doctors</NavLink></li>
                                <li><NavLink to="/Contact">› Contact Us</NavLink></li>
                                <li><NavLink to="/Form_book_appt">› Book Appointment</NavLink></li>
                            </ul>
                        </div>

                        <div className="footer-sec3">
                            <h3>Opening Hours</h3>
                            <span>Mon - Sat</span>
                            <p>8:00 AM - 10:00 PM</p>

                            <span>Sunday</span>
                            <p>Emergency Only</p>
                        </div>

                        <div className="footer-sec4">
                            <h3>Contact Info</h3>

                            <p>MediCare Hospital, City Medical Road, Chandigarh</p>
                            <p><a href="tel:+1235436788">+123-543-6788</a></p>
                            <p><a href="tel:+1117652390">+111-765-2390</a></p>
                            <p><a href="mailto:medicare@gmail.com">medicare@gmail.com</a></p>
                            <p><a href="mailto:medicaresupport@gmail.com">medicaresupport@gmail.com</a></p>
                        </div>

                    </div>
                </div>
            </section>
        </>
    )
}

export default Footer;

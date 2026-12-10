import React from "react";
const Contact = () => {
    return (
        <>
            <section className="contact">
                <div className="container">
                    <div className="contact-head">
                        <span>Get In Touch</span>
                        <h3>Contact Us</h3>
                    </div>
                    <div className="contact-features">
                        <div className="contact-sec">
                            <h4>Contact</h4>
                            <span>+123-543-6788</span>
                            <span>+111-765-2390</span>
                        </div>

                        <div className="contact-sec">
                            <h4>Opening Hours</h4>
                            <span>Mon-Sat:9:00 AM - 11</span>
                            <span>+111-765-2390</span>
                        </div>

                        <div className="contact-sec">
                            <h4>Email</h4>
                            <span>medicare@gmail.com</span>
                            <span>medicaresupport@gmail.com</span>
                        </div>

                        <div className="contact-sec">
                            <h4>Address</h4>
                            <span>mediCare Hospital, City</span>
                            <span>Medical Road, Chandigarh</span>
                        </div>
                    </div>
                </div>
            </section>
            <section className="">
                <div className="container">
                    <div className="contact-form-head">
                        <span>We're Ready to Help</span>
                        <h3>Send Message</h3>
                    </div>
                </div>
                <div className="container d-flex justify-content-center mt-4 mb-5">
                    <form className="w-50">

                        <div className="mb-3">
                            <label className="form-label" style={{ color: 'rgb(93, 201, 201)' }}>Full Name</label>
                            <input
                                name="fullname"
                                type="text"
                                className="form-control"
                                placeholder="Enter your name"
                            /> <br />
                        </div>

                        <div className="mb-3">
                            <label className="form-label" style={{ color: 'rgb(93, 201, 201)' }}>Email Address</label>
                            <input
                                name="email"
                                type="email"
                                className="form-control"
                                placeholder="Enter your email"
                            />  <br />
                        </div>

                        <div className="mb-3">
                            <label className="form-label" style={{ color: 'rgb(93, 201, 201)' }}>Phone Number</label>
                            <input
                                name="tel"
                                type="tel"
                                className="form-control"
                                placeholder="Enter your number"
                            />  <br />
                        </div>

            
                        <div className="mb-3">
                            <label className="form-label" style={{ color: 'rgb(93, 201, 201)' }}>Your Message</label>
                            <textarea
                                name="message"
                                className="form-control"
                                rows="3"
                                placeholder="Enter your message here..."
                            ></textarea>  <br />
                        </div>
                        
                            <div className="text-center">
                                <button type="submit" className="btn btn-primary">
                                    Send Message
                                </button>
                            </div>

                            
                        

                    </form>
                </div>
            </section>
        </>
    )
}
export default Contact
import React from "react";
import hos2 from './images/hos2.jpg'
import hos3 from './images/hos3.jpg'
import hos4 from './images/hos4.jpg'
import hos5 from './images/hos5.jpg'
const About = ()=>{
    return (
        <>
        <section className='AboutUs'>
                        <div className='container'>
                            <div className='abt-banner'>
                                <div className='abt-img'>
                                    <div className='img-sec1'>
                                        <img className='abt-img1' src={hos2} alt="img2" />
                                        <img className='abt-img2' src={hos3} alt="img3" />
                                    </div>
                                    <div className='img-sec2'>
                                        <img className='abt-img3' src={hos4} alt="img4" />
                                        <img className='abt-img4' src={hos5} alt="img5" />
                                    </div>
                                </div>
                                <div className='abt-heading'>
                                    <div className='head-main'>
                                        <h3>ABOUT US</h3>
                                        <h4> Compassionate & Quality Medical Care </h4>
                                        <span>MediCare provides quality healthcare with experienced doctors, advanced medical facilities
                                            and compassionate patient care. </span>
                                    </div>
                                    <div className='abt-content-main'>
                                        <div className='abt-content1'>
                                            <h4>Qualified Medical Experts</h4>
                                            <span>Our skilled and experienced doctors are dedicated to delivering personalized care and ensuring the best treatment for every patient. </span>
                                        </div>
                                        <div className='abt-content2'>
                                            <h4>Comprehensive Healthcare Services</h4>
                                            <span>We offer a wide range of medical services under one roof, providing convenient and reliable healthcare for all.</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* <div className='abt-footer'>
                                <img className='abt-footer-img' src={hos4} alt="" />
                            </div> */}
                        </div>
        
                    </section>

                    <section className="abt-features">
                                <div className="container">
                                    <div className="abt-sec">
                                        <div className="abt-main">
                                           <h2> 12000+</h2>
                                           <span>Patients Treated</span>
                                        </div>

                                        <div className="abt-main">
                                           <h2> 3500+</h2>
                                           <span>Surgeries</span>
                                        </div>

                                        <div className="abt-main">
                                           <h2> 65+</h2>
                                           <span>Specialists</span>
                                        </div>

                                        <div className="abt-main">
                                           <h2> 22+</h2>
                                           <span>Award Won</span>
                                        </div>
                                    </div>
                                </div>
                    </section>
        </>
    )
}
export default About
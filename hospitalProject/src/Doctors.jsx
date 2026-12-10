import React from "react";
import hos9 from './images/hos9.jpg'
import hos10 from './images/hos10.jpg'
import hos11 from './images/hos11.jpg'
import hos12 from './images/hos12.jpg'
const Doctors = ()=>{
    return (
        <>
       
         { <section className='doctors-main'>
                        <div className='container'>
                            <div className='doctors-head'>
                                <span>Patient Feedback</span>
                                <h3>Our Doctors</h3>
                            </div>
                            <div className='doctor-images'>
                                <div className='images-sec'>
                                    <img className='ser-img' src={hos9} alt="" />
                                    <h4>Dr. John</h4>
                                    <span>Anesthesiologist</span>
                                    <div className='ser-but'>
                                        <button>Book Now</button>
                                    </div>
                                </div>
        
                                <div className='images-sec'>
                                    <img className='ser-img' src={hos10} alt="" />
                                    <h4>Dr. Sharry</h4>
                                    <span>Neurologist</span>
        
                                    <div className='ser-but'>
        
                                        <button>Book Now</button>
                                    </div>
                                </div>
        
                                <div className='images-sec'>
                                    <img className='ser-img' src={hos11} alt="" />
                                    <h4>Dr. Petter</h4>
                                    <span>Radiologist</span>
                                    <div className='ser-but'>
        
                                        <button>Book Now</button>
                                    </div>
                                </div>
        
                                 <div className='images-sec'>
                                    <img className='ser-img' src={hos12} alt="" />
                                    <h4>Dr. Dazzy</h4>
                                    <span>Gynecologist</span>
                                    <div className='ser-but'>
        
                                        <button>Book Now</button>
                                    </div>
                                </div>
                            </div>
        
                        </div>
                    </section> }
        </>
    )
}
export default Doctors
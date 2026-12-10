import React from "react";
import hos6 from './images/hos6.jpg'
import hos7 from './images/hos7.jpg'
import hos8 from './images/hos8.jpg'
import Form_book_appt from "./Form_book_appt";
import {useNavigate} from 'react-router-dom'

const Services = ()=>{
    const navigate = useNavigate()
    return(
        <>
       <section className='services-sec'>
                       <div className='container'>
                           <div className='services-head'>
                               <span>What We Offer</span>
                               <h3>Our Services</h3>
                           </div>
       
                           <div className='service-images'>
                               <div className='images-sec'>
                                   <img className='ser-img' src={hos6} alt="" />
                                   <h4>Dental Surgery</h4>
                                   <span>We provide specialized dental care and advanced treatments to maintain healthy teeth and beautiful smiles.</span>
                                   <div className='ser-but'>
                                       <button onClick={()=> navigate('/Signup')}>Book Appointment</button>
                                   </div>
                               </div>
       
                               <div className='images-sec'>
                                   <img className='ser-img' src={hos7} alt="" />
                                   <h4>Heart Surgery</h4>
                                   <span>Our cardiac specialists provide advanced heart care and surgical treatments with a focus on patient safety.</span>
       
                                   <div className='ser-but'>
       
                                       <button onClick={()=> navigate('/Signup')}>Book Appointment</button>
                                   </div>
                               </div>
       
                               <div className='images-sec'>
                                   <img className='ser-img' src={hos8} alt="" />
                                   <h4>Eye Treatment</h4>
                                   <span>Our eye care services focus on diagnosis, treatment and maintaining healthy vision.</span>
                                   <div className='ser-but'>
       
                                       <button onClick={()=>navigate('/Signup')}>Book Appointment</button>
                                   </div>
                               </div>
                           </div>
                       </div>
                   </section>
        </>
    )
}
export default Services
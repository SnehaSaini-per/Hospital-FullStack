import React from 'react'
import About from './About.jsx'
import Services from './Services.jsx'
import Doctors from './Doctors.jsx'
import Departments from './Departments.jsx'
import Contact from './Contact.jsx'
import img1 from './images/hos1.jpg'
import hos2 from './images/hos2.jpg'
import hos3 from './images/hos3.jpg'
import hos4 from './images/hos4.jpg'
import hos5 from './images/hos5.jpg'
import hos6 from './images/hos6.jpg'
import hos7 from './images/hos7.jpg'
import hos8 from './images/hos8.jpg'
import hos9 from './images/hos9.jpg'
import hos10 from './images/hos10.jpg'
import hos11 from './images/hos11.jpg'
import hos12 from './images/hos12.jpg'
import './oindex.css'

const Index = () => {
    return (
        <>
            <section className='banner'>
                <div className='container'>
                    <div className='img1'>
                        <img src={img1} alt="hello" />
                        <div className='heading'>
                            <div className='headWelcome'>
                                <h3>Welcome to MediCare</h3>
                            </div>
                            <div className='headPara'>
                                <p>At MediCare, your health and well-being are our top priorities. and support at every step of your journey. Your health is our responsibility!</p>            </div>
                            <div className='headButton'>
                                <button>Learn more</button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className='features'>
                <div className='container'>
                    <div className='indexBest'>
                        <div className='adTech'>
                            <h4>Advanced Equipments</h4>
                            <span>Equipped with modern technology for accurate and efficient treatment.</span>
                        </div>
                        <div className='adTech'>
                            <h4>24/7 Emergency Care</h4>
                            <span>We are available around the clock to provide emergency care.</span>
                        </div>

                        <div className='adTech'>
                            <h4>Qualified Doctors</h4>
                            <span>Our experienced doctors ensure quality care for every patient.</span>
                        </div>
                    </div>
                </div>
            </section>
<About/>
<Services/>
<Departments/>
<Doctors/>
<Contact/>
        </>
    )
}
export default Index
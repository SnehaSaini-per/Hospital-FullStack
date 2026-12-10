// import React from "react";
// import { useNavigate } from "react-router-dom";
// const Departments = () => {
//     const navigate = useNavigate()
//     return (
//         <>
//             <section className="department">
//                 <div className="container">
//                     <div className="department-head">

//                         <span>Why Choose Us</span>
//                         <h3>Our Departments</h3>
//                     </div>


//                     <div className="department-content">
//                         <div className="dept-name">
//                             <div className="dept">
//                                 <button> CARDIOLOGY</button>
//                             </div>
//                             <div className="dept">

//                                 <button> NEUROLOGY</button>
//                             </div>

//                             <div className="dept">
//                                 <button> ORTHOPEDICS</button>
//                             </div>

//                             <div className="dept">
//                                 <button> PADIATRICS</button>
//                             </div>

//                             <div className="dept">
//                                 <button> EMERGENCY</button>
//                             </div>
//                         </div>


//                         <div className="dept-descrip">
//                             <h3>Advanced Cardiology Care</h3>

//                             <p>Our advanced cardiology services provide comprehensive care for heart-related conditions through modern technology, expert specialists and personalized treatment plans. We focus on early diagnosis, effective treatment and improving heart health to help patients lead healthier lives.</p>
//                             <div className="dept-lines">
//                                 <p> Advanced heart treatments and expert care for a healthier heart.</p>

//                                 <p>Personalized cardiac care with modern technology and skilled specialists.</p>
//                                 <p>From heart checkups to treatments, we care for your heart.  </p>
//                             </div>
//                             <div className='dept-but'>
//                                 <button onClick={() => navigate('/Form_book_appt')}>Book Appointment</button>
//                             </div>
//                         </div>


//                     </div>
//                 </div>
//             </section>
//         </>
//     )
// }
// export default Departments

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Departments = () => {

    const navigate = useNavigate();

    const [activeDept, setActiveDept] = useState("Cardiology");

    const departments = {
        Cardiology: {
            title: "Advanced Cardiology Care",
            description: "Our Cardiology Department provides expert heart care with modern diagnostic tools and personalized treatment plans for all heart conditions.",
            lines: [
                "Advanced heart treatments and expert care for a healthier heart.",
                "Personalized cardiac care with modern technology and skilled specialists.",
                "From heart checkups to treatments, we care for your heart."
            ]
        },

        Neurology: {
            title: "Expert Neurology Care",
            description: "Our Neurology Department specializes in diagnosing and treating disorders of the brain, nerves and nervous system with expert care.",
            lines: [
                "Advanced diagnosis for brain and nervous system disorders.",
                "Experienced neurologists offering personalized treatment.",
                "Comprehensive care for better neurological health."
            ]
        },

        Orthopedics: {
            title: "Advanced Orthopedic Care",
            description: "Our Orthopedic Department provides expert treatment for bone, joint and muscle conditions to help patients regain mobility and strength.",
            lines: [
                "Expert care for bone, joint and muscle problems.",
                "Modern treatments to improve mobility and flexibility.",
                "Personalized rehabilitation and recovery support."
            ]
        },

        Pediatrics: {
            title: "Specialized Pediatric Care",
            description: "Our Pediatrics Department offers compassionate healthcare for children, supporting their growth, development and overall well-being.",
            lines: [
                "Gentle and compassionate care for every child.",
                "Regular health checkups and growth monitoring.",
                "Expert pediatricians dedicated to children's health."
            ]
        },

        Emergency: {
            title: "24/7 Emergency Care",
            description: "Our Emergency Department provides prompt medical attention and critical care for urgent medical conditions with a dedicated healthcare team.",
            lines: [
                "Immediate medical attention during emergencies.",
                "Dedicated medical staff available around the clock.",
                "Rapid response and critical care support."
            ]
        }
    };

    return (
        <>
            <section className="department">

                <div className="container">

                    <div className="department-head">
                        <span>Why Choose Us</span>
                        <h3>Our Departments</h3>
                    </div>

                    <div className="department-content">

                        {/* LEFT SIDE BUTTONS */}
                        <div className="dept-name">

                            {Object.keys(departments).map((dept) => (
                                <div className="dept" key={dept}>
                                    <button
                                        className={activeDept === dept ? "active" : ""}
                                        onClick={() => setActiveDept(dept)}
                                    >
                                        {dept.toUpperCase()}
                                    </button>
                                </div>
                            ))}

                        </div>

                        {/* RIGHT SIDE CONTENT */}
                        <div className="dept-descrip">

                            <h3>{departments[activeDept].title}</h3>

                            <p>{departments[activeDept].description}</p>

                            <div className="dept-lines">

                                {departments[activeDept].lines.map((line, index) => (
                                    <p key={index}>✦ {line}</p>
                                ))}

                            </div>

                            <div className="dept-but">
                                <button onClick={() => navigate('/Signup')}>
                                    Book Appointment
                                </button>
                            </div>

                        </div>

                    </div>

                </div>

            </section>
        </>
    );
};

export default Departments;
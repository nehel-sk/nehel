import { MdOutlineEmail } from "react-icons/md";    
import { FiPhone } from "react-icons/fi";
import { IoLocationOutline } from "react-icons/io5";
import { HiDevicePhoneMobile } from "react-icons/hi2";

import './contact.css'

const Contact = ()=>{
    return(
        <>
            <section className="contact" id="contact">
                <div className="contact-container">

                    <div className="contact-intro">

                        <p className="title">
                            <span></span>
                            CONTACT
                        </p>
                        <p className='header'>Let's<span> Talk.</span></p>
                        <div className="description">
                            <p>
                                Have a question or a project in mind? I'm always open to discussing<br/> new opportunities, creative ideas and collabrations.
                            </p>
                        </div>

                    </div>

                    
                    <div className="contact-content">
                        {/* <div className="badges">
                            <div className="badge">
                                <IoLocationOutline />
                                <span> Kochi, Kerala</span>
                            </div>
                            <div className="badge">
                                <FiPhone />
                                <span> 8281527731</span>
                            </div>
                            <div className="badge">
                                <MdOutlineEmail />
                                <span> nehelsunny05@gmail.com</span>
                            </div>
                            
                        </div>*/}
                        {/* Left: contact details */}
                        <div className="badges">
                            <div className="badge">
                                <span className="badge-icon"><IoLocationOutline /></span>
                                <div className="badge-text">
                                    <small>Location</small>
                                    <p>Kochi, Kerala</p>
                                </div>
                            </div>

                            <a className="badge" href="tel:+918281527731">
                                <span className="badge-icon"><HiDevicePhoneMobile /></span>
                                <div className="badge-text">
                                    <small>Mobile</small>
                                    <p>+91 82815 27731</p>
                                </div>
                            </a>

                            <a className="badge" href="mailto:nehelsunny05@gmail.com">
                                <span className="badge-icon"><MdOutlineEmail /></span>
                                <div className="badge-text">
                                    <small>Email</small>
                                    <p>nehelsunny05@gmail.com</p>
                                </div>
                            </a>
                        </div>

                        {/* Right: image */}
                        <div className="contact-image">
                            <img src={'mailicon.png'} alt="Illustration of getting in touch" />
                        </div>
                    </div>

                </div>
            </section>
        </>
    )
}
export default Contact
import {BriefcaseBusiness, Atom, MapPin} from 'lucide-react'
import { FaReact } from "react-icons/fa";
import './about.css'
import profile from '../assets/profile.png'


const About = ()=>{

    const yearOfExperience = (startDate)=>{
        const start = new Date(startDate)
        const now = new Date()

        let months = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth())
        if (now.getDate() < start.getDate()) months--;
        const years = Math.floor(months / 12)

        return years
    }
    const experience = yearOfExperience("2024-01-09")
    console.log('experience: ',experience)
    return(
        <>
            <section className="about" id='about'>
                <div className="about-content">
                    <p className='title'><span></span>ABOUT ME</p>
                    <p className='header'>A little about <span>myself.</span></p>
                    <div className="about-description">
                        <p>
                            I'm a Frontend Developer specializing in React.js,
                            passionate about building clean and user-friendly web experiences.
                            I enjoy turning ideas into reality and building digital solutions
                            that make an impact.
                        </p>
                    </div>
                    <div className="about-cards">

                        <div className="about-card">
                            <BriefcaseBusiness className="card-icon" size={34} />
                            <h3>{experience}+</h3>
                            <p>Years of experice</p>
                        </div>
                        <div className="about-card">
                            <FaReact className="card-icon" size={34} />
                            <h3>React.js</h3>
                            <p>Primary Technology</p>
                        </div>
                        <div className="about-card">
                            <MapPin className="card-icon" size={34} />
                            <h3>India</h3>
                            <p>Based in Kerala</p>
                        </div>
                    </div>
                </div>
                <div className="about-image">
                    <div className="photo-blob"></div>
                    <div className="photo-orbit"></div>
                    <div className="photo-dots"></div>
                    <img src={profile} alt="Nehel Sunny" />
                </div>
            </section>
        
        </>
    )
}

export default About
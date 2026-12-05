import { IoLogoGithub } from "react-icons/io";
import { FaLinkedin } from "react-icons/fa";
import './footer.css'

const Footer = ()=>{
    return(
        <>
            <section className="footer">
                <div className="container">
                    <a href="#" className="logo" >
                        NSY<span>.</span>
                    </a>
                    <p>&copy; {new Date().getFullYear()} NSY<span>.</span> All rights reserved.</p>

                    <div className="links">
                        <a
                            href="https://github.com/nehel-sk"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="GitHub"
                        >
                            <IoLogoGithub style={{ color: "#000000" }} size={30}/>
                        </a>
            
                        <a
                            href="https://www.linkedin.com/in/nehel-sunny"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="LinkedIn"
                        >
                            <FaLinkedin style={{ color: "#64748b", }} size={30}/>
                        </a>
                    </div>
                </div>
            </section>
        </>
    )
}
export default Footer
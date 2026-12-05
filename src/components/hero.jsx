
import { ArrowUpRight} from "lucide-react";
import { IoLogoGithub } from "react-icons/io";
import { FaLinkedin } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";    
import "./hero.css";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">

        <p className="hero-label">
          <span></span>
          HELLO, I'M
        </p>

        <h1 className="hero-name">
          Nehel <span>Sunny</span>
        </h1>

        <h2 className="hero-role">
          <span>Frontend Developer </span>|<span> React.js Enthusiast</span>
        </h2>

        <p className="hero-description">
          I build modern, responsive and user-friendly web experiences that turn ideas into reality.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="view-btn btn ">
            View My Work <span>→</span>
          </a>

          <a href="#contact" className=" connect-btn btn ">
            Let's Connect
          </a>
        </div>

        <div className="hero-socials">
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

          <a
            href="mailto:nehelsunny05@gmail.com"
            target="_blank"
            rel="noreferrer"
          >
            <MdOutlineEmail style={{ color: "#64748b", }} size={30}/>
          </a>
        </div>

      </div>

      <div className="hero-visual">
        <div className="code-card">
          <div className="code-header">
            <span></span>
            <span></span>
            <span></span>
            <p>developer.jsx</p>
          </div>

          <div className="code-content">
            <p><span>const</span> developer = {"{"}</p>
            <p className="indent">
              name: <span>"Nehel Sunny"</span>,
            </p>
            <p className="indent">
              role: <span>"Frontend Developer"</span>,
            </p>
            <p className="indent">
              skills: [
            </p>
            <p className="indent more">
              "React.js",
            </p>
            <p className="indent more">
              "JavaScript",
            </p>
            <p className="indent more">
              "CSS"
            </p>
            <p className="indent">]</p>
            <p>{"}"}</p>
          </div>
        </div>
      </div>

    </section>
  );
}

export default Hero;

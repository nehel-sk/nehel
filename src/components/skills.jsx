import {
  SiReact,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiGit,
  SiMysql,
  SiDotnet,
  SiNodedotjs,
} from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";

import "./skills.css";

const skills = [
  { name: "React.js", icon: SiReact, color: "#61DAFB" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
  { name: "CSS3", icon: SiCss, color: "#1572B6" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Git", icon: SiGit, color: "#F05032" },
  { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
  { name: "MySQL", icon: SiMysql, color: "#4479A1" },
  { name: "C#", icon: TbBrandCSharp, color: "#9B4F96" },
  { name: ".NET", icon: SiDotnet, color: "#512BD4" },
];

const Skills = () => {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">

        {/* Left Side */}
        <div className="skills-left">

          <div className="skills-label">
            <span></span>
            MY SKILLS
          </div>

          <h2>
            Technologies I Work <span>With.</span>
          </h2>

          <p>
            A collection of technologies and tools
            <br />
            I use to bring ideas to life.
          </p>

          <a href="#projects" className="skills-btn">
            Explore More <span>→</span>
          </a>

        </div>

        {/* Right Side */}
        <div className="skills-grid">

          {skills.map((skill) => {
            const Icon = skill.icon;

            return (
              <div
                className="skill-box"
                key={skill.name}
                title={skill.name}
                aria-label={skill.name}
              >
                <Icon
                  style={{ color: skill.color }}
                  className="tech-icon"
                />
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default Skills;

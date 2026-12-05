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
  SiSupabase,
} from "react-icons/si";
import { TbBrandCSharp, TbApi } from "react-icons/tb";
import { DiMsqlServer } from "react-icons/di";
import { IoLogoGithub } from "react-icons/io";
import { FaRegClock } from "react-icons/fa";
import { LuExternalLink } from "react-icons/lu";
import './projects.css'


const Projects = ()=>{
    
    const skills = [
        { name: "React.js", icon: SiReact, color: "#61DAFB" },
        { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
        { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
        { name: "CSS3", icon: SiCss, color: "#1572B6" },
        { name: "CSS", icon: SiCss, color: "#1572B6" },
        { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
        { name: "Git", icon: SiGit, color: "#F05032" },
        { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
        { name: "MySQL", icon: SiMysql, color: "#4479A1" },
        { name: "C#", icon: TbBrandCSharp, color: "#9B4F96" },
        { name: ".NET", icon: SiDotnet, color: "#512BD4" },
        { name: "ASP.NET", icon: SiDotnet, color: "#512BD4" },
        { name: "Supabase", icon: SiSupabase, color: "#3FCF8E" },
        { name: "SQL Server", icon: DiMsqlServer, color: "#CC2927" },
        { name: "API", icon: TbApi, color: "#FF6C37" },
    ];
    

    const projectList = [
        {
            title: "Netflix Clone",
            subtitle: "Movie Streaming Application",
            description: "A movie streaming interface inspired by Netflix, featuring movie browsing and an engaging user experience.",
            image: 'netflix.png',
            technologies: ["React.js", "Tailwind CSS", "API"],
            status: "Completed",
            github: "https://github.com/nehel-sk/Netflix-demo",
            demo:''
            // demo: "https://nehel-sk.github.io/Netflix-demo/"
        },
        {
            title: "Curlz",
            subtitle: "Salon Booking Application",
            description: "A modern salon booking application delivering an efficient appointment scheduling experience.",
            image: 'curlz.png',
            technologies: ["React.js", "ASP.NET", "SQL Server"],
            status: "Completed",
            github: "https://github.com/nehel-sk/front-End-Clurz",
            demo: ""
        },
        {
            title: "Mayu Chat",
            subtitle: "Real-time Messaging Application",
            description: "A highly secure chat application designed to provide users with the privacy they deserve.",
            image: 'mayuchat.png',
            technologies: ["React.js", "Tailwind CSS", "Supabase"],
            status: "In Progress",
            github: "",
            demo: ""
        }
        
    ]

    return(
        <>
            <section className="projects" id='projects'>
                <div className="projects-intro">
                    <p className='title'><span></span>PROJECTS</p>
                    <p className='header'>Some of My <span>Work.</span></p>
                    <div className="description">
                        <p>
                            A showcase of my recent projects buit with passion and dedication.
                        </p>
                    </div>
                </div>

                {/* projectcards */}
                <div className="project-cards">
                    {projectList.map((project, index)=>{
                        return(
                            <div className="project-card">
                                <div className="project-image">
                                    <img src={project.image} alt={project.title}/>
                                    {/* <span className={`project-status ${
                                        project.status === "Completed"? "completed" : "in-progress"
                                    }`}>
                                        {project.status}
                                    </span> */}
                                </div>

                                {/* Project detials */}
                                <div className="project-details">
                                    <h3>
                                       <span className="project-number">
                                            0{index + 1}
                                       </span>
                                       {project.title}
                                    </h3>

                                    <h4>{project.subtitle}</h4>

                                    {/* <p className="project-description">
                                        {project.description}
                                    </p> */}

                                    {/* project technologies used */}
                                    <div className="project-tech">
                                        {project.technologies.map((tech)=>{
                                            const skill = skills.find((s)=>(s.name == tech))
                                            console.log(skill)
                                            const Icon = skill?.icon
                                            return(
                                                <span key={tech} className="tech">
                                                    {Icon && <Icon size={20}  style={{ color: skill.color }} />}
                                                    {tech}
                                                </span>
                                            )
                                        })}
                                    </div>

                                    {/* project links */}
                                    <div className="project-links">
                                        {project.github && (
                                            <>
                                                <a href={project.github} target="_blank" rel="noreferrer">
                                                    <IoLogoGithub style={{ color: "#000000" }} size={20}/> view code
                                                </a>
                                                <span className="link-divider"></span>
                                            </>
                                        )}

                                        {project.demo? (
                                            <a href={project.demo} target="_blank" rel="noreferrer">
                                                <LuExternalLink style={{ color: "#000000" }} size={20} />
                                                Live Demo
                                            </a>
                                        ):(
                                            <span className="coming-soon">
                                                <FaRegClock size={20}/>
                                                coming soon
                                            </span>
                                        )}
                                    </div>
                    
                                </div>
                                
                            </div>
                            
                        )
                    })}
                </div>
            </section>
        </>
    )
}

export default Projects
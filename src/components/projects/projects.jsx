import "./projects.css";
import { useJourney } from "../../context/JourneyContext";
import PageWrapper from "../PageWrapper";

const projects = [
  {
    title: "Project Nova",
    description:
      "Interactive 3D developer portfolio built with React, Three.js and React Three Fiber.",
    tech: [
      "React",
      "Three.js",
      "R3F",
      "GSAP"
    ],
    github: "#",
    live: "#"
  },

  {
    title: "AI Assistant",

    description:
      "Full-stack AI assistant using Spring Boot, React and OpenAI APIs.",

    tech: [
      "Spring Boot",
      "React",
      "MySQL"
    ],

    github: "#",

    live: "#"

  },

  {
    title: "MERN Chat",

    description:
      "Real-time chat application with authentication and Socket.io.",

    tech: [
      "MongoDB",
      "Express",
      "React",
      "Node"
    ],

    github: "#",

    live: "#"

  },

  {
    title: "Expense Tracker",

    description:
      "Personal finance tracker with authentication and analytics.",

    tech: [
      "React",
      "Node",
      "MongoDB"
    ],

    github: "#",

    live: "#"
  }
];

export default function Projects() {

  const { section, goToSection } = useJourney();

  if (section !== "projects") return null;

  return (
    <PageWrapper>

    <section className="projects">

      <div className="projects-header">

        <p>MY WORK</p>
        <h1>
          Featured Projects
        </h1>

      </div>
      <div className="projects-grid">
        {
          projects.map((project) => (

            <div

              className="project-card"
              key={project.title}

            >
              <h2>
                {project.title}
              </h2>
              <p>
                {project.description}
              </p>
              <div className="tech-stack">
                {
                  project.tech.map((tech)=>(
                    <span
                      key={tech}
                    >
                      {tech}
                    </span>
                  ))
                }

              </div>
              <div className="project-buttons">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Demo
                </a>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >

                  GitHub
                </a>
              </div>
            </div>
          ))
        }
      </div>

      <button
        className="next-section"
        onClick={() =>
          goToSection("achievements")
        }
      >
        Continue →
      </button>
    </section>
    </PageWrapper>
  );
}
import "./projects.css";
import { useJourney } from "../../context/JourneyContext";
import PageWrapper from "../PageWrapper";
import FloatingProject from "./FloatingProject";

const projects = [
  {
    title: "AI based Career Lens",
    description:
      "Full-stack platform for student career readiness and opportunity safety, featuring skill-gap analysis, personalized roadmaps, practice tracking, scam-risk detection, and an AI career assistant.",
    tech: [
      "React.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      " Prisma",
      "JWT",
      "Axios",
    ],
    github: "https://github.com/sathvikreddy5/Career_Lens",
    live: "https://career-lens-sage.vercel.app",
    className: "project-one",
  },
  {
    title: "AlgoRace - Algorithm visualizer",
    description:
      "Interactive graph algorithm visualizer built with React that allows users to create, edit, and explore graphs while visualizing Dijkstra, BFS, and A* algorithms step-by-step",
    tech: [" JavaScript ", "React", "Tailwind  css", "Lucide React"],
    github: "https://github.com/sathvikreddy5/algorace",
    live: "https://algorace-two.vercel.app",
    className: "project-two",
  },
  // {
  //   title: "MERN Chat",
  //   description:
  //     "Real-time chat application with authentication and Socket.io.",
  //   tech: ["MongoDB", "Express", "React", "Node"],
  //   github: "#",
  //   live: "#",
  //   className: "project-three",
  // },
  // {
  //   title: "Expense Tracker",
  //   description: "Personal finance tracker with authentication and analytics.",
  //   tech: ["React", "Node", "MongoDB"],
  //   github: "#",
  //   live: "#",
  //   className: "project-four",
  // },
];

export default function Projects() {
  const { section, goToSection } = useJourney();

  if (section !== "projects") return null;

  return (
    <PageWrapper>
      <section className="projects">
        <div className="projects-header">
          <p>PROJECTS SECTION</p>

          <span className="sp1">
            Explore the projects I've built throughout my development journey.
          </span>
        </div>

        <div className="space-grid">
          <div className="space-track">
            {[...projects, ...projects].map((project, index) => (
              <FloatingProject
                key={`${project.title}-${index}`}
                title={project.title}
                description={project.description}
                tech={project.tech}
                github={project.github}
                live={project.live}
              />
            ))}
          </div>
        </div>

        <button
          className="next-section"
          onClick={() => goToSection("achievements")}
        >
          Continue Journey →
        </button>
      </section>
    </PageWrapper>
  );
}

import "./about.css";
import { useJourney } from "../../context/JourneyContext";
import PageWrapper from "../PageWrapper";

function About() {
  const { section, goToSection } = useJourney();

  if (section !== "about") return null;

  return (
    <PageWrapper>
      <section className="about">
        <div className="about-card">
          <p className="about-small">ABOUT ME</p>

          <h1>Sathvik Reddy</h1>

          <h2>Full Stack Developer</h2>

          <p>
            Passionate B.Tech student focused on building modern web
            applications using Javascript, tailwind css, express.js, node.js,  webApi, React.js and few
            related to full stack technologies . I enjoy solving problems which
            are related to Full stack development.
          </p>

          <button onClick={() => goToSection("skills")}>
            Continue Journey →
          </button>
        </div>
      </section>
    </PageWrapper>
  );
}

export default About;

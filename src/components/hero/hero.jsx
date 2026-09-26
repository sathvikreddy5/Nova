import "../../styles/hero.css";
import { useJourney } from "../../context/JourneyContext";

function Hero({ journeyStarted, setJourneyStarted }) {

  const { section, goToSection } = useJourney();

  if (section !== "hero") return null;

  return (
    <section className="hero">

      <div className={journeyStarted ? "hero-content hide" : "hero-content"}>

  

        <h1 className="hero-title">
          THE   
          <span>     DEVELOPER'S COSMOS</span>
        </h1>

        <p className="hero-tagline">
          Every section is a destination.
          Every project is a mission.
          Every achievement marks another milestone.
        </p>

        <button
          className="hero-btn"
          onClick={() => {

            setJourneyStarted(true);

            setTimeout(() => {

              goToSection("about");

            }, 1000);

          }}
        >
          Begin Mission

        </button>

      </div>

    </section>
  );

}

export default Hero;
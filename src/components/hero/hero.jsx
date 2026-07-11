import "../../styles/hero.css";
import { useJourney } from "../../context/JourneyContext";

function Hero({ journeyStarted, setJourneyStarted }) {

  const { section, goToSection  } = useJourney();

  if (section !== "hero") return null;

  return (
    <section className="hero">

      <div className={journeyStarted ? "hero-content hide" : "hero-content"}>

        <p className="hero-small">
          PROJECT NOVA
        </p>

        <h1>
          Sathvik
          <br />
          Reddy
        </h1>

        <h2>
          Software Engineer
        </h2>

        <p className="hero-tagline">
          Building immersive web experiences using
          React, Three.js and the MERN Stack.
        </p>

                <button
          onClick={() => {
            console.log("Button clicked");
            setJourneyStarted(true);

            setTimeout(() => {
              console.log("Going to about");
              goToSection("about");
            }, 1800);
          }}
        >
          BEGIN JOURNEY →
        </button>
              </div>
            </section>
          );
}

export default Hero;
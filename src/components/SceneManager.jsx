import { useJourney } from "../context/JourneyContext";
import Hero from "./hero/hero";
import About from "./about/about";
import Skills from "./skills/skills";
import Projects from "./projects/projects";
import Achievements from "./Achievements/Achievements";
import Contact from "./Contacts/Contacts";

function SceneManager({
  journeyStarted,
  setJourneyStarted,
}) {

  const { section } = useJourney();

  switch(section){
    case "hero":
      return (
        <Hero
          journeyStarted={journeyStarted}
          setJourneyStarted={setJourneyStarted}
        />
      );

    case "about":
      return <About/>;

    case "skills":
      return <Skills/>;

    case "projects":
      return <Projects />;
      
    case "achievements":
      return <Achievements />;

    case "contact":
      return (
        <Contact
            setJourneyStarted={setJourneyStarted}
        />
      );

    default:
      return null;
  }
}

export default SceneManager;
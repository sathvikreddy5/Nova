import { createContext, useContext, useState } from "react";

const JourneyContext = createContext();

const sections = [
  "hero",
  "about",
  "skills",
  "projects",
  "achievements",
  "contact",
];

export function JourneyProvider({ children }) {

  const [section, setSection] = useState("hero");
  const [transitioning, setTransitioning] = useState(false);

  const goToSection = (target) => {

    if (transitioning || target === section) return;

    setTransitioning(true);

    setTimeout(() => {

      setSection(target);

      setTimeout(() => {

        setTransitioning(false);

      }, 900);

    }, 700);

  };

  const goNext = () => {

    const index = sections.indexOf(section);

    if (index < sections.length - 1) {

      goToSection(sections[index + 1]);

    }

  };

  const goPrevious = () => {

    const index = sections.indexOf(section);

    if (index > 0) {

      goToSection(sections[index - 1]);

    }

  };

  return (

    <JourneyContext.Provider

      value={{

        section,

        transitioning,

        goNext,

        goPrevious,

        goToSection,

      }}

    >

      {children}

    </JourneyContext.Provider>

  );

}

export function useJourney() {

  return useContext(JourneyContext);

}
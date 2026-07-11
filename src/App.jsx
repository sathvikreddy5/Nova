import { useState } from "react";
import { JourneyProvider } from "./context/JourneyContext";
import Universe from "./universe/universe";
// import Hero from "./components/hero/hero";
import GravityNavbar from "./controls/GravityNavbar";
import JourneyTransition from "./components/JourneyTransition/JourneyTransition";
import SceneManager from "./components/SceneManager";

function App() {
  const [journeyStarted, setJourneyStarted] = useState(false);

  return (

    <JourneyProvider>

      <Universe
        journeyStarted={journeyStarted}
      />

      <GravityNavbar />
      <JourneyTransition />

      <SceneManager
        journeyStarted={journeyStarted}
        setJourneyStarted={setJourneyStarted}
      />
    </JourneyProvider>
  );
}

export default App;
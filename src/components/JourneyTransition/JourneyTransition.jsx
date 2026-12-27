import "./journeyTransition.css";
import { useJourney } from "../../context/JourneyContext";
export default function JourneyTransition() {

  const { transitioning } = useJourney();
  
  return (
    <div
      className={
        transitioning
          ? "journey-transition active"
          : "journey-transition"
      }
      
    >
      <div className="journey-light"></div>
    </div>
  );
}

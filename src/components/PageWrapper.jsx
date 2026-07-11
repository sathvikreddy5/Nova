import "./pageWrapper.css";
import { useJourney } from "../context/JourneyContext";

export default function PageWrapper({ children }) {

  const { transitioning } = useJourney();

  return (

    <div
      className={
        transitioning
          ? "page page-hide"
          : "page page-show"
      }
    >
      {children}
    </div>

  );

}
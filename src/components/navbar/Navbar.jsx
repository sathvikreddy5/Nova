import "./navbar.css";
import { useJourney } from "../../context/JourneyContext";

function Navbar(){

    const { section, goToSection } = useJourney();

    if(section==="hero") return null;

    return(

        <nav className="navbar">

            <button onClick={()=>goToSection("about")}>
                ABOUT
            </button>

            <button onClick={()=>goToSection("skills")}>
                SKILLS
            </button>

        </nav>

    );

}

export default Navbar;
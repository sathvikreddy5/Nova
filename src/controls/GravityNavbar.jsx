import "./gravityNavbar.css";
import { useJourney } from "../context/JourneyContext";

const items = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

export default function GravityNavbar() {

  const { section, goToSection } = useJourney();

  return (

    <nav className="navbar">

      <div className="logo">

        PROJECT NOVA

      </div>

      <div className="nav-links">

        {

          items.map((item)=>(

            <button

              key={item.id}

              onClick={()=>goToSection(item.id)}

              className={

                section===item.id

                ? "active"

                : ""

              }

            >

              {item.label}

            </button>

          ))

        }

      </div>

    </nav>

  );

}
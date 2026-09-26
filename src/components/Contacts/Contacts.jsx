import "./Contacts.css";
import { useJourney } from "../../context/JourneyContext";
import PageWrapper from "../PageWrapper";

const contacts = [
  {
    emoji: "📧",
    title: "Email",
    value: "r.sathvikredddy@gmail.com",
    link: "mailto:r.sathvikredddy@gmail.com",
    className: "email",
  },
  {
    emoji: "💼",
    title: "LinkedIn",
    value: "Sathvik reddy",
    link: "https://www.linkedin.com/in/sathvik-reddy-4027832a2/",
    className: "linkedin",
  },
  {
    emoji: "📱",
    title: "Mobile",
    value: "+91 9121469598",
    link: "tel:+91 9121469598",
    className: "mobile",
  },
];

export default function Contact({ setJourneyStarted }) {
  const { section, goToSection } = useJourney();

  if (section !== "contact") return null;

  return (
    <PageWrapper>
      <section className="contact">
        {/* TITLE */}

        <div className="contact-title">
          <p>Let's Connect</p>
        </div>

        {/* FLOATING PLANETS */}

        <div className="orbit-container">
          {contacts.map((item) => (
            <a
              key={item.title}
              href={item.link}
              target={item.title === "LinkedIn" ? "_blank" : "_self"}
              rel="noreferrer"
              className={`orbit-card ${item.className}`}
            >
              <div className="planet">
                <div className="planet-ring"></div>

                <span className="planet-icon">{item.emoji}</span>
              </div>

              <h3>{item.title}</h3>

              <p>{item.value}</p>
            </a>
          ))}
        </div>

        {/* RESTART */}

        <button
          className="restart-button"
          onClick={() => {
            window.scrollTo({
              top: 0,

              behavior: "smooth",
            });
            setJourneyStarted(false);

            goToSection("hero");
          }}
        >
          Back to home page
        </button>
      </section>
    </PageWrapper>
  );
}

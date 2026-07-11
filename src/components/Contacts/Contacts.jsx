import "./Contacts.css";
import { useJourney } from "../../context/JourneyContext";
import PageWrapper from "../PageWrapper";
import { SiLinkedin } from "react-icons/si";
import {
  Mail,
  Phone,
  FileText,
  ArrowUpRight,
  Globe
} from "lucide-react";
export default function Contact() {

  const { section } = useJourney();

  if (section !== "contact") return null;

  return (

    <PageWrapper>

      <section className="contact">

        <div className="contact-header">

          <p>MISSION CONTROL</p>

          <h1>Let's Connect</h1>

          <span>

            Ready to build something extraordinary together?

          </span>

        </div>

        <div className="contact-grid">

          {/* EMAIL */}

          <a

            href="mailto:yourmail@gmail.com"

            className="contact-card"

          >

            <Mail size={30} />

            <div>

              <h3>Email</h3>

              <p>yourmail@gmail.com</p>

            </div>

            <ArrowUpRight size={22}/>

          </a>

          {/* LINKEDIN */}

          <a

            href="https://linkedin.com/in/YOURPROFILE"

            target="_blank"

            rel="noreferrer"

            className="contact-card"

          >

            <SiLinkedin size={28} color="#0A66C2" />

            <div>

              <h3>LinkedIn</h3>

              <p>Connect professionally</p>

            </div>

            <ArrowUpRight size={22}/>

          </a>

          {/* MOBILE */}

          <a

            href="tel:+919999999999"

            className="contact-card"

          >

            <Phone size={30}/>

            <div>

              <h3>Mobile</h3>

              <p>+91 99999 99999</p>

            </div>

            <ArrowUpRight size={22}/>

          </a>

        </div>

        <a

          href="/resume.pdf"

          download

          className="resume-button"

        >

          <FileText size={24}/>

          Download Resume

        </a>

      </section>

    </PageWrapper>

  );

}
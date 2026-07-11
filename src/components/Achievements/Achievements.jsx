import "./Achievements.css";
import { useJourney } from "../../context/JourneyContext";
import PageWrapper from "../PageWrapper";

export default function Achievements() {

  const { section, goToSection } = useJourney();

  if (section !== "achievements") return null;

  return (

    <PageWrapper>

      <section className="achievements">

        <div className="achievements-header">

          <p>MY JOURNEY</p>

          <h1>Highlights</h1>

          <span>
            Competitions, coding profiles, certifications and continuous learning.
          </span>

        </div>

        {/* ================= COMPETITIONS ================= */}

        <div className="section-title">
          🏆 Competition Achievements
        </div>

        <div className="competition-grid">

          <div className="competition-card">

            <span className="gold">🥇 First Place</span>

            <h2>Generative AI Hackathon</h2>

            <p>
              Secured 1st Place in our college Generative AI Hackathon by building an AI-powered solution with my team.
            </p>

          </div>

          <div className="competition-card">

            <span className="silver">🥈 Runner-Up</span>

            <h2>Cyber Security Competition</h2>

            <p>
              Runner-Up in the Cyber Security Competition conducted by Supraja Technologies.
            </p>

          </div>

        </div>

        {/* ================= CODING ================= */}

        <div className="section-title">
          💻 Coding Profiles
        </div>

        <div className="profiles-grid">

          <a
            className="profile-card"
            href="https://leetcode.com/u/YOUR_USERNAME/"
            target="_blank"
            rel="noopener noreferrer"
          >

            <h3>🟡 LeetCode</h3>

            <p>250+ Problems Solved</p>

            <span>View Profile ↗</span>

          </a>

          <a
            className="profile-card"
            href="https://www.hackerrank.com/YOUR_USERNAME"
            target="_blank"
            rel="noopener noreferrer"
          >

            <h3>🟢 HackerRank</h3>

            <p>Problem Solving</p>

            <span>View Profile ↗</span>

          </a>

          <a
            className="profile-card"
            href="https://github.com/YOUR_USERNAME"
            target="_blank"
            rel="noopener noreferrer"
          >

            <h3>⚫ GitHub</h3>

            <p>Projects & Open Source</p>

            <span>View Profile ↗</span>

          </a>

        </div>

        {/* ================= CERTIFICATES ================= */}

        <div className="section-title">
          📜 Certifications
        </div>

        <div className="certificates">

          <span>Cisco Python Essentials 1</span>

          <span>Cisco Python Essentials 2</span>

          <span>Networking Essentials</span>

          <span>Operating Systems</span>

          <span>Database Management Systems</span>

          <span>Data Structures & Algorithms</span>

        </div>

        {/* ================= EDUCATION ================= */}

        <div className="section-title">
          🎓 Education
        </div>

        <div className="education-card">

          <h2>B.Tech - Computer Science Engineering</h2>

          <p>
            Building strong fundamentals in software engineering,
            data structures & algorithms, cloud computing and full-stack development.
          </p>

        </div>

        {/* ================= CURRENT FOCUS ================= */}

        <div className="section-title">
          🚀 Current Focus
        </div>

        <div className="focus-grid">

          <span>MERN Stack</span>

          <span>Java</span>

          <span>DSA</span>

          <span>AWS</span>

          <span>Three.js</span>

          <span>System Design</span>

        </div>

        <button

          className="next-section"

          onClick={() => goToSection("contact")}

        >

          Continue Journey →

        </button>

      </section>

    </PageWrapper>

  );

}
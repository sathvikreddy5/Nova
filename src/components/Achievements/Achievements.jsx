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

          <span className="sp1">
            Competitions, coding profiles, certifications .
          </span>
        </div>

        {/* ================= COMPETITIONS ================= */}

        <div className="section-title">🏆 Competition Achievements</div>

        <div className="competition-grid">
          <div className="competition-card">
            <span className="gold"> First Place</span>

            <h2>🥇 1st Prize — Ideathon | GNITS | 2026</h2>

            <p>
              Presented an innovative solution addressing a real-world problem
              and secured 1st Prize among participating teams through
              problem-solving, ideation, and technical implementation.
            </p>
          </div>

          <div className="competition-card">
            <span className="gold">First Place</span>

            <h2>🥇 1st Prize — Generative AI Hackathon | VJIT </h2>

            <p>
              Won 1st Prize in a Generative AI-focused hackathon by developing
              and presenting an innovative AI-powered solution that addressed a
              real-world problem.
            </p>
          </div>

          <div className="competition-card">
            <span className="silver"> Runner-Up</span>

            <h2>🥈 Runner-Up — Cybersecurity Hackathon</h2>

            <p>
              Secured Runner-Up in a cybersecurity hackathon organized by
              Supraja Technologies, presenting an innovative solution focused on
              addressing a real-world cybersecurity challenge.
            </p>
          </div>
        </div>

        {/* ================= CODING ================= */}

        <div className="section-title">💻 Coding Profiles</div>

        <div className="profiles-grid">
          <a
            className="profile-card"
            href="https://leetcode.com/u/Sathvik_Reddy05/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <h3>🟡 LeetCode</h3>

            <p>555+ Problems Solved</p>

            <span>View Profile ↗</span>
          </a>

          <a
            className="profile-card"
            href="https://www.geeksforgeeks.org/profile/rsathvikx56p?tab=activity"
            target="_blank"
            rel="noopener noreferrer"
          >
            <h3>🟢 GeeksForGeeks</h3>

            <p>Problem Solving</p>

            <span>View Profile ↗</span>
          </a>

          <a
            className="profile-card"
            href="https://github.com/sathvikreddy5"
            target="_blank"
            rel="noopener noreferrer"
          >
            <h3>⚫ GitHub</h3>

            <p>Projects & Open Source</p>

            <span>View Profile ↗</span>
          </a>
        </div>

        {/* ================= CERTIFICATES ================= */}

        <div className="section-title">📜 Certifications</div>

        <div className="certificates">
          <span>Cisco Python Essentials 1</span>

          <span>Cisco Python Essentials 2</span>

          <span>Networking Essentials</span>

          <span>Operating Systems</span>

          <span>Database Management Systems</span>

          <span>Data Structures & Algorithms</span>
        </div>

        {/* ================= EDUCATION ================= */}

        <div className="section-title">🎓 Education</div>

        <div className="education-card">
          <h2>B.Tech - Computer Science Engineering</h2>

          <p>
            Building strong fundamentals in software engineering, data
            structures & algorithms, cloud computing and full-stack development.
          </p>
        </div>

        <button className="next-section" onClick={() => goToSection("contact")}>
          Continue Journey →
        </button>
      </section>
    </PageWrapper>
  );
}

import "./FloatingProject.css";
import { useRef } from "react";

export default function FloatingProject({
  title,
  description,
  tech,
  github,
  live,
  className,
}) {
  const podRef = useRef();

  const move = (e) => {
    const rect = podRef.current.getBoundingClientRect();

    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    const dx = e.clientX - cx;
    const dy = e.clientY - cy;

    const distance = Math.sqrt(dx * dx + dy * dy);

    const radius = 220;

    const influence = Math.max(0, radius - distance);

    if (distance > 0 && influence > 0) {
      const tx = (dx / distance) * influence * 0.08;
      const ty = (dy / distance) * influence * 0.08;

      podRef.current.style.transform = `
        translate(${tx}px, ${ty}px)
        rotateX(${-ty / 8}deg)
        rotateY(${tx / 8}deg)
        scale(${1 + influence / 1200})
      `;
    }
  };

  const leave = () => {
    podRef.current.style.transform =
      "translate(0px,0px) rotateX(0deg) rotateY(0deg) scale(1)";
  };

  return (
    <div className={`floating-project ${className}`}>
      <div
        ref={podRef}
        className="project-inner"
        onMouseMove={move}
        onMouseLeave={leave}
      >
        <div className="pod-glow"></div>

        <div className="glass-pod">
          <h2>{title}</h2>

          <p>{description}</p>

          <div className="features">
            {/* 
    <p>⭐ 3D Animations</p>

    <p>⭐ Responsive UI</p>

    <p>⭐ Smooth Transitions</p> */}
          </div>

          <div className="pod-tech">
            {tech.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>

          <div className="pod-buttons">
            <a href={github} target="_blank" rel="noreferrer">
              GitHub
            </a>

            <a href={live} target="_blank" rel="noreferrer">
              Live Demo
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

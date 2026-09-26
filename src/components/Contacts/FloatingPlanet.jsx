import { useRef } from "react";
import "./FloatingPlanet.css";

export default function FloatingPlanet({
  emoji,
  title,
  value,
  href,
  className = "",
}) {

  const planetRef = useRef(null);

  const handleMove = (e) => {

    const rect = planetRef.current.getBoundingClientRect();

    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    const dx = e.clientX - cx;
    const dy = e.clientY - cy;

    const distance = Math.sqrt(dx * dx + dy * dy);

    const radius = 220;

    const influence = Math.max(0, radius - distance);

    if (distance > 0 && influence > 0) {

      const tx = (dx / distance) * influence * 0.12;
      const ty = (dy / distance) * influence * 0.12;

      planetRef.current.style.transform =
        `translate(${tx}px,${ty}px) scale(${1 + influence / 900})`;

    }

  };

  const handleLeave = () => {

    planetRef.current.style.transform =
      "translate(0px,0px) scale(1)";

  };

  return (

    <a

      href={href}

      target={title === "LinkedIn" ? "_blank" : "_self"}

      rel="noreferrer"

      className={`floating-planet ${className}`}

      ref={planetRef}

      onMouseMove={handleMove}

      onMouseLeave={handleLeave}

    >

      <div className="planet-glow"></div>

      <div className="planet-core">

        <span className="planet-emoji">

          {emoji}

        </span>

      </div>

      <h3>{title}</h3>

      <p>{value}</p>

    </a>

  );

}
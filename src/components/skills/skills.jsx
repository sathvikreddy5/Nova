import { Canvas } from "@react-three/fiber";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { Environment, Stars } from "@react-three/drei";

import { useJourney } from "../../context/JourneyContext";
import SolarSystem from "../../objects/SolarSystem";
import PageWrapper from "../PageWrapper";

export default function Skills() {

  const { section, goToSection } = useJourney();

  if (section !== "skills") return null;

  return (

    <PageWrapper>

      <section
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 20,
        }}
      >

        <Canvas
          camera={{
            position: [0, 6, 23],
            fov: 42,
          }}
        >

          {/* LIGHTS */}

          <ambientLight intensity={1.4} />

          <directionalLight
            position={[12, 10, 8]}
            intensity={3}
            color="#ffffff"
          />

          <pointLight
            position={[0, 8, 0]}
            intensity={25}
            color="#38BDF8"
          />

          <pointLight
            position={[-15, 5, -8]}
            intensity={20}
            color="#22C55E"
          />

          <pointLight
            position={[15, 5, -8]}
            intensity={20}
            color="#F97316"
          />

          {/* BACKGROUND */}

          <Environment preset="night" />

          <Stars
            radius={250}
            depth={80}
            count={9000}
            factor={5}
            fade
            speed={1}
          />

          {/* SOLAR SYSTEM */}

          <SolarSystem />

          {/* EFFECTS */}

          <EffectComposer>

            <Bloom
              intensity={1.2}
              luminanceThreshold={0.15}
              luminanceSmoothing={0.9}
            />

          </EffectComposer>

        </Canvas>

        {/* HEADING */}

        <div
          style={{
            position: "absolute",
            top: 110,
            left: "50%",
            transform: "translateX(-50%)",
            textAlign: "center",
            color: "white",
            zIndex: 100,
          }}
        >

          <p
            style={{
              color: "#38BDF8",
              letterSpacing: "6px",
              marginBottom: "12px",
            }}
          >
            MY SKILLS
          </p>

          {/* <h6
            style={{
              fontSize: "36px",
            }}
          >
            Technology Universe
          </h6> */}

          <p
            style={{
              color: "#ccd8e8",
              marginTop: "22px",
            }}
          >
            Technologies I work with to make web applications.
          </p>
        </div>

        {/* CONTINUE BUTTON */}

        <button
          onClick={() => goToSection("projects")}
          style={{
            position: "absolute",
            bottom: 45,
            left: "50%",
            transform: "translateX(-50%)",
            padding: "16px 36px",
            border: "none",
            borderRadius: "40px",
            background: "#38BDF8",
            color: "white",
            fontSize: "17px",
            fontWeight: "600",
            cursor: "pointer",
            boxShadow: "0 0 25px rgba(56,189,248,.35)",
            zIndex: 100,
          }}
        >
          Continue Journey →
        </button>
      </section>
    </PageWrapper>
  );
}
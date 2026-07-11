import { Float, Html } from "@react-three/drei";
import { useState } from "react";

export default function ProjectCard({
  title,
  tech,
  color,
  position,
}) {

  const [hovered, setHovered] = useState(false);

  return (

    <Float
      speed={2}
      floatIntensity={0.4}
    >

      <group
        position={position}
      >

        <mesh
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
          scale={hovered ? 1.1 : 1}
        >

          <boxGeometry
            args={[2.2,1.2,.25]}
          />

          <meshStandardMaterial

            color="#0F172A"

            emissive={color}

            emissiveIntensity={hovered ? 2 : .8}

            metalness={.8}

            roughness={.25}

          />

        </mesh>

        <Html center>

          <div
            style={{
              width:"170px",
              textAlign:"center",
              color:"white",
              fontFamily:"Inter",
              pointerEvents:"none"
            }}
          >

            <h3
              style={{
                marginBottom:"6px"
              }}
            >
              {title}
            </h3>

            <p
              style={{
                fontSize:"12px",
                color:"#94A3B8"
              }}
            >
              {tech}
            </p>

          </div>

        </Html>

      </group>

    </Float>

  );

}
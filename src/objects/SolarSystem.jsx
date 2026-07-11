import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import Planet from "./Planet";

const frontend = [
  { name: "React", color: "#61DAFB" },
  { name: "HTML", color: "#E34F26" },
  { name: "CSS", color: "#1572B6" },
  { name: "JavaScript", color: "#F7DF1E" },
  { name: "Three.js", color: "#FFFFFF" },
  { name: "Vite", color: "#8B5CF6" },
];

const backend = [
  { name: "Node", color: "#22C55E" },
  { name: "Express", color: "#CBD5E1" },
  { name: "Java", color: "#F97316" },
  { name: "Spring", color: "#84CC16" },
  { name: "JWT", color: "#EAB308" },
  { name: "REST", color: "#38BDF8" },
];

const database = [
  { name: "MongoDB", color: "#22C55E" },
  { name: "MySQL", color: "#2563EB" },
  { name: "Firebase", color: "#F59E0B" },
];

export default function SolarSystem() {

  const system = useRef();

  useFrame(({ mouse, clock }, delta) => {

  if (!system.current) return;

  // Gentle idle motion
  system.current.rotation.y += delta * 0.08;

  // Smooth mouse movement
  const targetX = mouse.y * 0.08;
  const targetZ = -mouse.x * 0.08;

  system.current.rotation.x +=
    (targetX - system.current.rotation.x) * 0.04;

  system.current.rotation.z +=
    (targetZ - system.current.rotation.z) * 0.04;

  // Floating motion
  system.current.position.y +=
    (
      Math.sin(clock.elapsedTime * 0.45) * 0.3 -
      system.current.position.y
    ) * 0.03;

});

  return (

    <group ref={system}>

      <Planet

        title="FRONTEND"

        color="#38BDF8"

        position={[-12,0,0]}

        radius={3.2}

        orbitSpeed={0.35}

        skills={frontend}

      />

      <Planet

        title="BACKEND"

        color="#F97316"

        position={[0,0,0]}

        radius={3.2}

        orbitSpeed={0.25}

        skills={backend}

      />

      <Planet

        title="DATABASE"

        color="#22C55E"

        position={[12,0,0]}

        radius={3}

        orbitSpeed={0.45}

        skills={database}

      />

    </group>

  );

}
import { Float, Ring } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import ProjectCard from "./ProjectCard";

const projects = [
  {
    title: "Project Nova",
    tech: "React • Three.js • R3F",
    color: "#38BDF8",
    angle: 0,
  },
  {
    title: "MERN Chat",
    tech: "MongoDB • Express • React • Node",
    color: "#22C55E",
    angle: 90,
  },
  {
    title: "AI Assistant",
    tech: "OpenAI • React • Spring",
    color: "#F97316",
    angle: 180,
  },
  {
    title: "Portfolio",
    tech: "React • GSAP • Three.js",
    color: "#A855F7",
    angle: 270,
  },
];

export default function SpaceStation() {

  const station = useRef();

  const ring1 = useRef();
  const ring2 = useRef();

  useFrame((state) => {

    if (!station.current) return;

    station.current.rotation.y += 0.0015;

    station.current.position.y =
      Math.sin(state.clock.elapsedTime * .7) * .15;

    ring1.current.rotation.z += 0.003;
    ring2.current.rotation.z -= 0.002;

  });

  return (

    <group ref={station}>

      {/* CORE */}

      <Float
        speed={2}
        floatIntensity={0.4}
      >

        <mesh>

          <cylinderGeometry
            args={[1,1,1.2,64]}
          />

          <meshStandardMaterial

            color="#111827"

            emissive="#38BDF8"

            emissiveIntensity={1.8}

            metalness={1}

            roughness={0.2}

          />

        </mesh>

      </Float>

      {/* RING 1 */}

      <Ring

        ref={ring1}

        args={[3.8,4,128]}

        rotation={[Math.PI/2,0,0]}

      >

        <meshBasicMaterial

          color="#38BDF8"

          transparent

          opacity={0.35}

          side={2}

        />

      </Ring>

      {/* RING 2 */}

      <Ring

        ref={ring2}

        args={[5.4,5.6,128]}

        rotation={[Math.PI/2,0,0]}

      >

        <meshBasicMaterial

          color="#22C55E"

          transparent

          opacity={0.25}

          side={2}

        />

      </Ring>

      {/* PROJECT MODULES */}

      {

        projects.map((project)=>{

          const rad =
            project.angle *
            Math.PI /
            180;

          return(

            <ProjectCard

              key={project.title}

              title={project.title}

              tech={project.tech}

              color={project.color}

              position={[

                Math.cos(rad)*7,

                0,

                Math.sin(rad)*7

              ]}

            />

          );

        })

      }

    </group>

  );

}
import { Float, Text, Ring } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import SkillNode from "./SkillNode";
import Orbit from "./Orbit";

export default function Planet({
  title,
  color,
  position,
  radius = 3,
  orbitSpeed = 0.3,
  skills = [],
}) {

  const planet = useRef();
  const ring = useRef();

  const [hovered, setHovered] = useState(false);

 useFrame((state, delta) => {

  if (!planet.current) return;

  planet.current.rotation.y += delta * 0.25;

  const t = state.clock.elapsedTime;

  planet.current.position.y =
    Math.sin(t * 0.6 + position[0]) * 0.25;

  planet.current.position.x =
    Math.sin(t * 0.18 + position[2]) * 0.12;

  planet.current.position.z =
    Math.cos(t * 0.22 + position[0]) * 0.12;

  if (ring.current) {

    ring.current.rotation.z += delta * 0.15;

  }

});

  return (

    <group position={position}>

      <Float

        speed={2}

        rotationIntensity={0.3}

        floatIntensity={0.4}

      >

        {/* Atmosphere */}

        <mesh scale={1.35}>

          <sphereGeometry args={[1,64,64]} />

          <meshBasicMaterial

            color={color}

            transparent

            opacity={0.12}

          />

        </mesh>

        {/* Planet */}

        <mesh

          ref={planet}

          onPointerOver={()=>setHovered(true)}

          onPointerOut={()=>setHovered(false)}

          scale={hovered?1.08:1}

        >

          <sphereGeometry args={[1,64,64]} />

          <meshStandardMaterial

            color={color}

            emissive={color}

            emissiveIntensity={2.5}

            metalness={0.25}

            roughness={0.35}

          />

        </mesh>

        {/* Ring */}

        <Ring

          ref={ring}

          args={[2.7,2.9,120]}

          rotation={[Math.PI/2,0,0]}

        >

          <meshBasicMaterial

            color={color}

            transparent

            opacity={0.35}

            side={2}

          />

        </Ring>

        {/* Title */}

        <Text

          position={[0,-1.8,0]}

          fontSize={0.35}

          color="white"

          anchorX="center"

        >

          {title}

        </Text>

      </Float>

      {/* Skills Orbit */}

      <Orbit

        speed={orbitSpeed}

      >
                {skills.map((skill, index) => {

          const angle =
            (Math.PI * 2 * index) /
            skills.length;

          const x =
            Math.cos(angle) * radius;

          const z =
            Math.sin(angle) * radius;

          const y =
            Math.sin(angle * 2) * 0.45;

          return (

            <SkillNode

              key={skill.name}

              name={skill.name}

              color={skill.color}

              position={[x, y, z]}

            />

          );

        })}

      </Orbit>

      {/* Moon */}

      <Orbit speed={orbitSpeed * 1.7}>

        <mesh position={[2.2,0,0]}>

          <sphereGeometry args={[0.15,32,32]} />

          <meshStandardMaterial

            color="#F8FAFC"

            emissive="#F8FAFC"

            emissiveIntensity={1}

          />

        </mesh>

      </Orbit>

      {/* Sparkles */}

      {Array.from({ length: 18 }).map((_, i) => {

        const angle =
          (Math.PI * 2 * i) / 18;

        return (

          <mesh

            key={i}

            position={[
              Math.cos(angle) * 3.4,
              Math.sin(i) * 0.3,
              Math.sin(angle) * 3.4,
            ]}

          >

            <sphereGeometry args={[0.03,8,8]} />

            <meshBasicMaterial

              color="white"

            />

          </mesh>

        );

      })}

    </group>

  );

}
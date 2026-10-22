import { Float } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import { Html } from "@react-three/drei";

export default function SkillNode({
  position,
  color,
  name,
}) {

  const node = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {

    if (!node.current) return;

    node.current.rotation.y += 0.02;

    const target = hovered ? 1.35 : 1;

    node.current.scale.x +=
      (target - node.current.scale.x) * 0.08;

    node.current.scale.y +=
      (target - node.current.scale.y) * 0.08;

    node.current.scale.z +=
      (target - node.current.scale.z) * 0.08;

    node.current.position.y =
      position[1] +
      Math.sin(
        state.clock.elapsedTime * 2 +
        position[0]
      ) * 0.08;
  });

  return (
    <Float
      speed={3}
      rotationIntensity={0.4}
      floatIntensity={0.5}
    >

      <group
        ref={node}
        position={position}
      >

        {/* Glow */}
        <mesh scale={1.8}>
          <sphereGeometry args={[0.16,32,32]} />

          <meshBasicMaterial
            color={color}
            transparent
            opacity={hovered ? 0.35 : 0.15}
          />
        </mesh>

        {/* Main Skills are used  */}

        <mesh
          onPointerOver={() => setHovered(true)}
         onPointerOut={() => setHovered(false)}

        >
          <sphereGeometry args={[0.12,32,32]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={hovered ? 6 : 3}
            metalness={0.5}
            roughness={0.2}
          />
        </mesh>

        {/* Skill Name */}

            <Html
            position={[0, 0.38, 0]}
            center
            distanceFactor={12} 
            transform
            occlude={false}
            >

            <div
                style={{
                color: color,
                fontWeight: "700",
                fontSize: "13px",
                letterSpacing: "0.5px",
                textShadow: `
                    0 0 8px ${color},
                    0 0 16px ${color},
                    0 0 24px ${color}
                `,
                whiteSpace: "nowrap",
                pointerEvents: "none",
                userSelect: "none",
                }}
            >
                {name}
            </div>
            </Html>
            </group>
    </Float>
  );
}

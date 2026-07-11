import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";

export default function StarField({ journeyStarted }) {
  const group = useRef();

  const stars = useMemo(() => {
    const data = [];

    for (let i = 0; i < 3000; i++) {
      data.push({
        position: [
          (Math.random() - 0.5) * 120,
          (Math.random() - 0.5) * 180,
          -Math.random() * 200,
        ],
        scale: Math.random() * 0.14 + 0.03,
      });
    }

    return data;
  }, []);

  useFrame(() => {
    const speed = journeyStarted ? 0.7: 0.3;

    group.current.children.forEach((star) => {
      star.position.z += speed;

      if (star.position.z > 5) {
        star.position.z = -200;
      }
    });
  });

  return (
    <group ref={group}>
      {stars.map((star, i) => (
        <mesh
          key={i}
          position={star.position}
          scale={star.scale}
        >
          <sphereGeometry args={[1, 6, 6]} />
          <meshBasicMaterial color={
            ["ffffff" , "#A78BFA", "#E2E8F0", "#C4B5FD", "#60A5FA"]
            [Math.floor(Math.random() * 5)]} 
            toneMapped = {false}/>
        </mesh>
      ))}
    </group>
  );
}
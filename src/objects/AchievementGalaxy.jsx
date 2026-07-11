import { Float, Html } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef, useState } from "react";

const achievements = [
  {
    title: "🏆 Hackathon Winner",
    sub: "1st Place - Generative AI",
    color: "#FACC15",
  },
  {
    title: "💻 HackerRank",
    sub: "Problem Solving",
    color: "#38BDF8",
  },
  {
    title: "📜 Cisco",
    sub: "Python • Networking",
    color: "#22C55E",
  },
  {
    title: "🌐 GitHub",
    sub: "Open Source",
    color: "#A855F7",
  },
  {
    title: "🔥 LeetCode",
    sub: "DSA Journey",
    color: "#F97316",
  },
  {
    title: "🎓 B.Tech",
    sub: "Computer Science",
    color: "#60A5FA",
  },
];

export default function AchievementGalaxy() {

  const galaxy = useRef();

  useFrame((state) => {

    galaxy.current.rotation.y += 0.001;

    galaxy.current.rotation.z =
      Math.sin(state.clock.elapsedTime * 0.15) * 0.05;

  });

  return (

    <group ref={galaxy}>

      {achievements.map((item, index) => (

        <AchievementStar

          key={item.title}

          item={item}

          index={index}

        />

      ))}

    </group>

  );

}

function AchievementStar({ item, index }) {

  const star = useRef();

  const [hovered, setHovered] = useState(false);

  const angle = (Math.PI * 2 * index) / achievements.length;

  const radius = 4 + index * 1.2;

  const offset = useMemo(() => Math.random() * 10, []);

  useFrame((state) => {

    const t = state.clock.elapsedTime * 0.35 + offset;

    star.current.position.x =
      Math.cos(t + angle) * radius;

    star.current.position.z =
      Math.sin(t + angle) * radius;

    star.current.position.y =
      Math.sin(t * 2) * 0.5;

    star.current.rotation.y += 0.02;

  });

  return (

    <Float
      speed={3}
      floatIntensity={0.5}
    >

      <group ref={star}>

        {/* Glow */}

        <mesh scale={2}>

          <sphereGeometry args={[0.18,32,32]} />

          <meshBasicMaterial

            color={item.color}

            transparent

            opacity={0.15}

          />

        </mesh>

        {/* Main */}

        <mesh

          scale={hovered ? 1.35 : 1}

          onPointerOver={() => setHovered(true)}

          onPointerOut={() => setHovered(false)}

        >

          <sphereGeometry args={[0.12,32,32]} />

          <meshStandardMaterial

            color={item.color}

            emissive={item.color}

            emissiveIntensity={hovered ? 7 : 3}

          />

        </mesh>

        <Html
          center
          distanceFactor={10}
          transform
        >

          <div
            style={{
              textAlign: "center",
              color: "white",
              pointerEvents: "none",
              userSelect: "none",
              width: "140px",
            }}
          >

            <div
              style={{
                fontWeight: 700,
                fontSize: "13px",
                color: item.color,
                textShadow: `0 0 15px ${item.color}`,
              }}
            >
              {item.title}
            </div>

            <div
              style={{
                fontSize: "11px",
                color: "#CBD5E1",
                marginTop: "4px",
              }}
            >
              {item.sub}
            </div>
          </div>
        </Html>
      </group>
    </Float>
  );
}
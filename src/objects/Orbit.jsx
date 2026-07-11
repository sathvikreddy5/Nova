import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";

export default function Orbit({
  children,
  speed = 0.3,
}) {

  const orbit = useRef();

  const tilt = useMemo(
    () => [
      (Math.random() - 0.5) * 0.8,
      Math.random() * Math.PI * 2,
      (Math.random() - 0.5) * 0.8,
    ],
    []
  );

  useFrame((state, delta) => {

  if (!orbit.current) return;

  orbit.current.rotation.y += delta * speed;

  orbit.current.rotation.x =
    tilt[0] +
    Math.sin(state.clock.elapsedTime * 0.35) * 0.12;

  orbit.current.rotation.z =
    tilt[2] +
    Math.cos(state.clock.elapsedTime * 0.27) * 0.12;

});

  return (

    <group
      ref={orbit}
      rotation={tilt}
    >
      {children}
    </group>

  );

}
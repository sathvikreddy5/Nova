import { useFrame, useThree } from "@react-three/fiber";

function CameraRig({ children, journeyStarted }) {
  const { camera } = useThree();

  useFrame(() => {
    const target = journeyStarted ? 1.5 : 3;

    camera.position.z +=
      (target - camera.position.z) * 0.03;
  });

  return children;
}

export default CameraRig;
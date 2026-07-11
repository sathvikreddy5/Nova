import { Canvas } from "@react-three/fiber";
import StarField from "../objects/StarField";
import CameraRig from "./CameraRig";
import Environment from "./Environment";
import Lights from "./Lights";

function Scene({ journeyStarted }) {
  return (
    <Canvas
      camera={{
        position: [0, 0, 5],
        fov: 50,
      }}
    >
      <Environment />
      <Lights />

      <CameraRig journeyStarted={journeyStarted}>
        <StarField journeyStarted={journeyStarted} />
      </CameraRig>
    </Canvas>
  );
}

export default Scene;
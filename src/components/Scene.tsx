import { Canvas } from "@react-three/fiber";
import { Environment, PresentationControls } from "@react-three/drei";

import Model from "./Model";
import Background from "./Background";

// @ts-ignore
import envMapUrl from "../assets/envMap/potsdamer_platz_0.256k.hdr?url";

const Scene = () => {
  return (
    <div style={{ width: '100%', height: '100%' }}>
      <Canvas camera={{ position: [0, 0, 16], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <Environment files={envMapUrl} />
        <Background />
        <PresentationControls
          config={{ mass: 2, tension: 300 }}
          snap={{ mass: 3, tension: 200 }}
          polar={[-Math.PI / 4, Math.PI / 4]}
          azimuth={[-Math.PI / 4, Math.PI / 4]}
        >
          <Model />
        </PresentationControls>
      </Canvas>
    </div>
  );
};

export default Scene;
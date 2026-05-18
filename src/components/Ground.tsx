import { RigidBody } from "@react-three/rapier";
import { useStore } from "../store";

export const Ground = () => {
  const addBlock = useStore((state) => state.addBlock);

  return (
    <RigidBody type="fixed" position={[0, -0.5, 0]}>
      <mesh 
        receiveShadow 
        onClick={(e) => {
          e.stopPropagation();
          const { x, y, z } = e.point;
          // Place block directly above the ground
          addBlock(Math.round(x), 0, Math.round(z));
        }}
      >
        <boxGeometry args={[100, 1, 100]} />
        <meshStandardMaterial color="#2d3a2d" />
      </mesh>
    </RigidBody>
  );
};

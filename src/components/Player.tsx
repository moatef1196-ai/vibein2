import { useFrame, useThree } from "@react-three/fiber";
import { RigidBody, CapsuleCollider, useRapier } from "@react-three/rapier";
import { useRef } from "react";
import { Vector3 } from "three";
import { useKeyboard } from "../hooks/useKeyboard";

const SPEED = 5;
const JUMP_FORCE = 6;

export const Player = () => {
  const { moveForward, moveBackward, moveLeft, moveRight, jump } = useKeyboard();
  const { camera } = useThree();
  const ref = useRef<any>(null);
  
  const { rapier, world } = useRapier();

  useFrame(() => {
    if (!ref.current) return;

    const velocity = ref.current.linvel();
    const pos = ref.current.translation();

    // Update camera position to match capsule head
    camera.position.set(pos.x, pos.y + 0.7, pos.z);

    const direction = new Vector3();
    const frontVector = new Vector3(0, 0, Number(moveBackward) - Number(moveForward));
    const sideVector = new Vector3(Number(moveLeft) - Number(moveRight), 0, 0);

    direction
      .subVectors(frontVector, sideVector)
      .normalize()
      .multiplyScalar(SPEED)
      .applyEuler(camera.rotation);

    // Update only X and Z velocity to not interfere with gravity
    ref.current.setLinvel({ x: direction.x, y: velocity.y, z: direction.z }, true);

    // Jumping - only if almost no vertical velocity (rough grounded check)
    if (jump && Math.abs(velocity.y) < 0.05) {
      ref.current.setLinvel({ x: velocity.x, y: JUMP_FORCE, z: velocity.z }, true);
    }
  });

  return (
    <RigidBody 
      ref={ref} 
      position={[0, 10, 0]} 
      mass={1} 
      type="dynamic" 
      lockRotations
    >
      <CapsuleCollider args={[0.5, 0.5]} />
    </RigidBody>
  );
};

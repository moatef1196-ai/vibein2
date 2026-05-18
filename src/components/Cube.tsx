import { RigidBody } from '@react-three/rapier';
import { useStore } from '../store';
import { useState } from 'react';
import { ThreeEvent } from '@react-three/fiber';

interface CubeProps {
  position: [number, number, number];
  type: string;
}

const colorMap: Record<string, string> = {
  dirt: '#403020',
  grass: '#2d3a2d',
  glass: '#cbd5e1',
  wood: '#4a331c',
  log: '#2a2015',
  stone: '#1e1b1b',
};

export const Cube = ({ position, type }: CubeProps) => {
  const addBlock = useStore((state) => state.addBlock);
  const removeBlock = useStore((state) => state.removeBlock);
  const [hover, setHover] = useState(false);

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    const { point, face } = e;
    
    // Alt key or Right click to remove?
    // Let's use simple logic: left click adds, but wait, usually left click breaks, right click places.
    // In browser, right click opens context menu unless prevented. 
    // For simplicity: click breaks block if doing ctrl+click, otherwise places block on face.
    if (e.altKey || e.ctrlKey) {
      removeBlock(position[0], position[1], position[2]);
      return;
    }

    if (face) {
      const { x, y, z } = face.normal;
      addBlock(position[0] + x, position[1] + y, position[2] + z);
    }
  };

  const isGlass = type === 'glass';

  return (
    <RigidBody position={position} type="fixed" colliders="cuboid">
      <mesh 
        castShadow
        receiveShadow
        onClick={handleClick}
        onPointerMove={(e) => { e.stopPropagation(); setHover(true); }}
        onPointerOut={(e) => { e.stopPropagation(); setHover(false); }}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial 
          color={hover ? '#ffffff' : (colorMap[type] || 'white')} 
          transparent={isGlass}
          opacity={isGlass ? 0.6 : 1}
        />
      </mesh>
    </RigidBody>
  );
};

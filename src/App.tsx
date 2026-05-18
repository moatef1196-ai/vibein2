import { Canvas } from '@react-three/fiber';
import { Sky, Stars } from '@react-three/drei';
import { Physics } from '@react-three/rapier';
import { useEffect } from 'react';

import { Player } from './components/Player';
import { FPV } from './components/FPV';
import { Ground } from './components/Ground';
import { Cubes } from './components/Cubes';
import { Actionbar } from './components/Actionbar';
import { useStore } from './store';
import { generateTerrain } from './utils/terrain';

export default function App() {
  const setWorld = useStore((state) => state.setWorld);

  useEffect(() => {
    // Generate an initial 40x40 area
    const initialBlocks = generateTerrain(40, 40);
    setWorld(initialBlocks);
  }, [setWorld]);

  return (
    <div className="w-full h-screen relative bg-[#080808] text-[#d4d4d4] font-mono overflow-hidden select-none">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
        {/* Crosshair */}
        <div className="w-5 h-[2px] bg-white opacity-60 absolute" />
        <div className="h-5 w-[2px] bg-white opacity-60 absolute" />
      </div>

      <Actionbar />

      <Canvas
        camera={{ fov: 70 }}
        shadows
      >
        <FPV />
        <Sky sunPosition={[100, 20, 100]} />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        <ambientLight intensity={0.4} />
        <directionalLight 
          position={[100, 100, 50]} 
          intensity={1.5} 
          castShadow 
          shadow-camera-left={-50}
          shadow-camera-right={50}
          shadow-camera-bottom={-50}
          shadow-camera-top={50}
          shadow-camera-near={0.1}
          shadow-camera-far={200}
        />

        <Physics gravity={[0, -20, 0]}>
          <Player />
          <Cubes />
          <Ground />
        </Physics>
      </Canvas>
      
      <div className="absolute top-12 left-12 flex flex-col text-[11px] tracking-widest text-white/40 uppercase z-10 pointer-events-none drop-shadow-md space-y-1">
        <p className="font-bold text-white/60 mb-2">Controls</p>
        <p>W, A, S, D - Move</p>
        <p>Space - Jump</p>
        <p>L-Click - Place Block</p>
        <p>Alt+Click - Remove</p>
        <p>1-6 - Select Type</p>
        <div className="pt-4 space-y-1">
          <p className="text-white/60">Click screen to lock</p>
          <p className="text-white/60">ESC to unlock</p>
        </div>
      </div>

      {/* Vignette */}
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_150px_rgba(0,0,0,0.8)] z-50"></div>

      <div className="absolute top-12 right-12 flex flex-col text-right text-[11px] tracking-widest text-white/40 uppercase z-10 pointer-events-none drop-shadow-md space-y-1">
        <p>React Three Fiber</p>
        <p>Voxel Engine Active</p>
      </div>
    </div>
  );
}

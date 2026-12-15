import React from 'react';
import {ThreeCanvas} from '@remotion/three';
import {EffectComposer, Bloom} from '@react-three/postprocessing';
import {H, W} from './theme';

// 3D anime uslubidagi fon: toon-material hilol, yulduzlar va bloom nuri.
const Crescent: React.FC<{f: number}> = ({f}) => (
  <group rotation={[0.15, f * 0.008, 0]} position={[0, 0.7, 0]}>
    <mesh position={[-1.1, 0.3, 0]}>
      <sphereGeometry args={[1.25, 48, 48]} />
      <meshToonMaterial color="#FFE9A8" />
    </mesh>
    <mesh position={[-0.55, 0.65, 0.55]}>
      <sphereGeometry args={[1.15, 48, 48]} />
      <meshToonMaterial color="#071621" />
    </mesh>
    {[[1.6, 1.3, 0.2], [2.1, -0.4, -0.3], [-2.3, 1.6, 0.4], [0.9, 2.0, -0.5], [-1.7, -1.1, 0.3]].map(([x, y, z], i) => (
      <mesh key={i} position={[x, y + Math.sin(f / 24 + i) * 0.12, z]} rotation={[f / 90 + i, f / 70, 0]}>
        <octahedronGeometry args={[0.16 + (i % 2) * 0.05, 0]} />
        <meshToonMaterial color="#A8E8FF" emissive="#7FD8FF" emissiveIntensity={2.4} />
      </mesh>
    ))}
  </group>
);

export const NamozThree: React.FC<{f: number}> = ({f}) => (
  <div style={{position: 'absolute', inset: 0, opacity: 0.92}}>
    <ThreeCanvas width={W} height={H} camera={{position: [0, 0, 6], fov: 42}} gl={{antialias: true}}>
      <color attach="background" args={['#04110D']} />
      <fog attach="fog" args={['#04110D', 8, 16]} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 4, 5]} intensity={1.4} />
      <pointLight position={[-3, -2, 3]} intensity={0.8} color="#9FE8B8" />
      <Crescent f={f} />
      <EffectComposer>
        <Bloom intensity={1.1} luminanceThreshold={0.25} luminanceSmoothing={0.3} mipmapBlur />
      </EffectComposer>
    </ThreeCanvas>
  </div>
);

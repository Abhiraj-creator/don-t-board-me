import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const PARTICLE_COUNT = 3000;

function DogParticles() {
  const meshRef = useRef();
  const mouseRef = useRef({ x: 0, y: 0 });

  const { positions, originalPositions, colors, sizes } = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const originalPositions = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);
    const sizes = new Float32Array(PARTICLE_COUNT);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      // Create a dog-head-like silhouette shape using parametric math
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random();
      
      let x, y, z;
      const region = Math.random();
      
      if (region < 0.4) {
        // Head circle
        const r = radius * 1.8;
        x = Math.cos(angle) * r;
        y = Math.sin(angle) * r + 0.5;
        z = (Math.random() - 0.5) * 0.8;
      } else if (region < 0.55) {
        // Left ear
        const r = radius * 0.7;
        x = Math.cos(angle) * r - 1.3;
        y = Math.sin(angle) * r + 2.0;
        z = (Math.random() - 0.5) * 0.4;
      } else if (region < 0.7) {
        // Right ear
        const r = radius * 0.7;
        x = Math.cos(angle) * r + 1.3;
        y = Math.sin(angle) * r + 2.0;
        z = (Math.random() - 0.5) * 0.4;
      } else if (region < 0.85) {
        // Body below head
        const r = radius * 2.2;
        x = Math.cos(angle) * r * 0.9;
        y = Math.sin(angle) * r * 0.6 - 1.5;
        z = (Math.random() - 0.5) * 1;
      } else {
        // Nose/snout area
        const r = radius * 0.5;
        x = Math.cos(angle) * r;
        y = Math.sin(angle) * r - 0.3;
        z = (Math.random() - 0.5) * 0.3 + 0.4;
      }

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      originalPositions[i * 3] = x;
      originalPositions[i * 3 + 1] = y;
      originalPositions[i * 3 + 2] = z;

      // Color - warm whites/pinks/reds
      const colorChoice = Math.random();
      if (colorChoice < 0.5) {
        // White/light gray
        const v = 0.85 + Math.random() * 0.15;
        colors[i * 3] = v;
        colors[i * 3 + 1] = v * 0.97;
        colors[i * 3 + 2] = v * 0.95;
      } else if (colorChoice < 0.8) {
        // Red accent
        colors[i * 3] = 0.9 + Math.random() * 0.1;
        colors[i * 3 + 1] = 0.1 + Math.random() * 0.1;
        colors[i * 3 + 2] = 0.08 + Math.random() * 0.08;
      } else {
        // Pink
        colors[i * 3] = 0.95;
        colors[i * 3 + 1] = 0.7 + Math.random() * 0.15;
        colors[i * 3 + 2] = 0.7 + Math.random() * 0.15;
      }

      sizes[i] = Math.random() * 3 + 1;
    }

    return { positions, originalPositions, colors, sizes };
  }, []);

  useFrame(({ clock, pointer }) => {
    if (!meshRef.current) return;
    const geo = meshRef.current.geometry;
    const posArray = geo.attributes.position.array;
    const time = clock.getElapsedTime();

    // Smooth mouse tracking
    mouseRef.current.x += (pointer.x * 3 - mouseRef.current.x) * 0.05;
    mouseRef.current.y += (pointer.y * 3 - mouseRef.current.y) * 0.05;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      const ox = originalPositions[i3];
      const oy = originalPositions[i3 + 1];
      const oz = originalPositions[i3 + 2];

      // Mouse repulsion
      const dx = ox - mouseRef.current.x;
      const dy = oy - mouseRef.current.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const maxDist = 2;
      let repelX = 0, repelY = 0;
      if (dist < maxDist) {
        const force = (1 - dist / maxDist) * 0.5;
        repelX = (dx / dist) * force;
        repelY = (dy / dist) * force;
      }

      // Gentle floating animation
      const floatX = Math.sin(time * 0.5 + i * 0.01) * 0.03;
      const floatY = Math.cos(time * 0.7 + i * 0.015) * 0.04;
      const floatZ = Math.sin(time * 0.3 + i * 0.02) * 0.02;

      posArray[i3] = ox + floatX + repelX;
      posArray[i3 + 1] = oy + floatY + repelY;
      posArray[i3 + 2] = oz + floatZ;
    }

    geo.attributes.position.needsUpdate = true;
    meshRef.current.rotation.y = Math.sin(time * 0.15) * 0.08;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={PARTICLE_COUNT}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={PARTICLE_COUNT}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        vertexColors
        size={0.04}
        sizeAttenuation
        transparent
        opacity={0.7}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

const HeroParticles = () => {
  return (
    <div className="hero-particles">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'auto',
        }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.5} />
        <DogParticles />
      </Canvas>
    </div>
  );
};

export default HeroParticles;

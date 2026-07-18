"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import * as THREE from "three";

function Constellation() {
  const groupRef = useRef<THREE.Group>(null);
  const pointsCount = 100;
  
  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(pointsCount * 3);
    const col = new Float32Array(pointsCount * 3);
    const colorTeal = new THREE.Color("#3DDDD0");
    const colorViolet = new THREE.Color("#A855F7");
    const colorAmber = new THREE.Color("#FFB020");
    
    for (let i = 0; i < pointsCount; i++) {
      // spherical distribution
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      const r = 2 + Math.random() * 3;
      
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
      
      const mixedColor = [colorTeal, colorViolet, colorAmber][Math.floor(Math.random() * 3)];
      col[i * 3] = mixedColor.r;
      col[i * 3 + 1] = mixedColor.g;
      col[i * 3 + 2] = mixedColor.b;
    }
    return [pos, col];
  }, []);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.1;
      groupRef.current.rotation.x += delta * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={pointsCount}
            args={[positions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            count={pointsCount}
            args={[colors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.15}
          vertexColors
          transparent
          opacity={0.8}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
        />
      </points>
      {/* Connecting lines could go here */}
    </group>
  );
}

export function KnowledgeUniverse() {
  return (
    <div className="w-full h-full absolute inset-0 rounded-2xl overflow-hidden bg-[#0C0A09]/80">
      <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
        <color attach="background" args={["#0C0A09"]} />
        <ambientLight intensity={0.5} />
        <Stars radius={50} depth={20} count={3000} factor={4} saturation={0} fade speed={1} />
        <Constellation />
        <OrbitControls enableZoom={true} enablePan={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
}

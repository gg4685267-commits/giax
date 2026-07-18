"use client";

import React, { useRef, useMemo, useLayoutEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { EffectComposer, Bloom, ChromaticAberration } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";
import { Vector2 } from "three";

const PARTICLE_COUNT = 10000;

function Particles() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  
  const { positions, colors, scales } = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    const cols = new Float32Array(PARTICLE_COUNT * 3);
    const sc = new Float32Array(PARTICLE_COUNT);

    const palette = [
      new THREE.Color("#F5A623"), // Amber
      new THREE.Color("#4ECDC4"), // Teal
      new THREE.Color("#9B59B6"), // Violet
      new THREE.Color("#FFFFFF"), // White
    ];

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const phi = Math.acos(-1 + (2 * i) / PARTICLE_COUNT);
      const theta = Math.sqrt(PARTICLE_COUNT * Math.PI) * phi;
      const r = 8 + Math.random() * 2.5;

      pos[i * 3] = r * Math.cos(theta) * Math.sin(phi);
      pos[i * 3 + 1] = r * Math.sin(theta) * Math.sin(phi);
      pos[i * 3 + 2] = r * Math.cos(phi);

      const c = palette[Math.floor(Math.random() * palette.length)];
      cols[i * 3] = c.r;
      cols[i * 3 + 1] = c.g;
      cols[i * 3 + 2] = c.b;

      sc[i] = Math.random() * 0.06 + 0.01;
    }
    return { positions: pos, colors: cols, scales: sc };
  }, []);

  useLayoutEffect(() => {
    if (!meshRef.current) return;
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      dummy.position.set(positions[i*3], positions[i*3+1], positions[i*3+2]);
      dummy.scale.setScalar(scales[i]);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
      color.setRGB(colors[i*3], colors[i*3+1], colors[i*3+2]);
      meshRef.current.setColorAt(i, color);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
    if (meshRef.current.instanceColor) meshRef.current.instanceColor.needsUpdate = true;
  }, [positions, colors, scales]);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y += delta * 0.05;
    
    // Parallax
    const targetX = (state.pointer.y * Math.PI) / 8;
    const targetY = (state.pointer.x * Math.PI) / 8;
    meshRef.current.rotation.x += (targetX - meshRef.current.rotation.x) * 0.05;
    meshRef.current.rotation.y += (targetY - meshRef.current.rotation.y) * 0.05;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, PARTICLE_COUNT]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshStandardMaterial
        toneMapped={false}
        roughness={0.1}
        metalness={0.9}
        emissiveIntensity={1.5}
      />
    </instancedMesh>
  );
}

export function KnowledgeSphere() {
  return (
    <div className="absolute inset-0 z-0 bg-[#0A0A0F] overflow-hidden pointer-events-auto">
      <Canvas camera={{ position: [0, 0, 20], fov: 45 }}>
        <ambientLight intensity={0.1} />
        <pointLight position={[0, 0, 0]} intensity={2} color="#F5A623" distance={15} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#4ECDC4" distance={30} />
        
        <Particles />
        
        <EffectComposer>
          <Bloom 
            luminanceThreshold={0.1} 
            mipmapBlur 
            intensity={2} 
          />
          <ChromaticAberration 
            blendFunction={BlendFunction.NORMAL} 
            offset={new Vector2(0.003, 0.003)} 
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
}

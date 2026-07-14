"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, Sparkles } from "@react-three/drei";
import type { Group } from "three";

const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** Slowly-drifting starfield + coloured energy particles (self-lit points). */
function Field() {
  const group = useRef<Group>(null);
  const reduce = useRef(prefersReduced());

  useFrame((_, dt) => {
    if (!reduce.current && group.current) {
      group.current.rotation.y += dt * 0.018;
      group.current.rotation.x += dt * 0.004;
    }
  });

  return (
    <group ref={group}>
      <Stars radius={140} depth={70} count={5200} factor={4} saturation={0} fade speed={reduce.current ? 0 : 0.5} />
      <Sparkles count={140} scale={[46, 46, 46]} size={3} speed={reduce.current ? 0 : 0.3} color="#8b5cf6" opacity={0.55} />
      <Sparkles count={90} scale={[54, 34, 54]} size={2.2} speed={reduce.current ? 0 : 0.22} color="#22d3ee" opacity={0.5} />
      <Sparkles count={60} scale={[38, 50, 38]} size={2.6} speed={reduce.current ? 0 : 0.26} color="#6366f1" opacity={0.45} />
    </group>
  );
}

export default function SpaceScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 1], fov: 75 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={prefersReduced() ? "demand" : "always"}
    >
      <Field />
    </Canvas>
  );
}

"use client";

import React, { useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import * as THREE from "three";
import type { SubjectMeta } from "@/lib/academic/types";
import { ArrowRight, X, Gauge, TrendingUp, Layers, ShieldAlert, Zap, BrainCircuit, ClipboardList, Route, FlaskConical } from "lucide-react";

const HEX: Record<string, string> = {
  "sky-500": "#0ea5e9", "red-500": "#ef4444", "red-600": "#dc2626",
  "blue-500": "#3b82f6", "blue-600": "#2563eb", "violet-500": "#8b5cf6",
  "amber-500": "#f59e0b", "cyan-500": "#06b6d4", "emerald-500": "#10b981",
  "orange-600": "#ea580c", "indigo-500": "#6366f1", "pink-500": "#ec4899",
  "yellow-500": "#eab308",
};
const hexFor = (t: string) => HEX[t.replace("text-", "")] ?? "#8b5cf6";

interface PlanetData extends SubjectMeta {
  color: string;
  radius: number;
  speed: number;
  phase: number;
  size: number;
  mastery: number;
}

/* ------------------------------- core -------------------------------- */
function AICore() {
  const inner = useRef<THREE.Mesh>(null);
  const shell = useRef<THREE.Mesh>(null);
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    if (inner.current) {
      inner.current.rotation.y += dt * 0.4;
      const s = 1 + Math.sin(t * 2) * 0.05;
      inner.current.scale.setScalar(s);
    }
    if (shell.current) shell.current.rotation.y -= dt * 0.15;
    if (ring1.current) ring1.current.rotation.z += dt * 0.3;
    if (ring2.current) ring2.current.rotation.x += dt * 0.25;
  });
  return (
    <group>
      <mesh ref={inner}>
        <icosahedronGeometry args={[1.5, 3]} />
        <meshStandardMaterial color="#0b1024" emissive="#4f46e5" emissiveIntensity={1.5} roughness={0.12} metalness={0.9} />
      </mesh>
      <mesh ref={ring1} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[2.8, 0.02, 16, 120]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.55} />
      </mesh>
      <mesh ref={ring2} rotation={[0, 0, Math.PI / 3]}>
        <torusGeometry args={[3.3, 0.015, 16, 120]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.4} />
      </mesh>
      <pointLight color="#a5b4fc" intensity={120} distance={60} decay={2} />
    </group>
  );
}

/* ------------------------------ planet ------------------------------- */
function Planet({
  data, frozen, hovered, onHover, onSelect, onEnter,
}: {
  data: PlanetData;
  frozen: boolean;
  hovered: boolean;
  onHover: (s: PlanetData | null) => void;
  onSelect: (s: PlanetData, pos: [number, number, number]) => void;
  onEnter: (s: PlanetData) => void;
}) {
  const group = useRef<THREE.Group>(null);
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((state, dt) => {
    if (group.current && !frozen) {
      const a = state.clock.elapsedTime * data.speed + data.phase;
      group.current.position.set(Math.cos(a) * data.radius, Math.sin(a * 0.6) * 1.2, Math.sin(a) * data.radius);
    }
    if (mesh.current) mesh.current.rotation.y += dt * 0.6;
  });
  return (
    <group ref={group}>
      <mesh
        ref={mesh}
        scale={hovered ? 1.35 : 1}
        onPointerOver={(e) => { e.stopPropagation(); onHover(data); document.body.style.cursor = "pointer"; }}
        onPointerOut={() => { onHover(null); document.body.style.cursor = "auto"; }}
        onClick={(e) => {
          e.stopPropagation();
          const p = new THREE.Vector3();
          (group.current ?? mesh.current)!.getWorldPosition(p);
          onSelect(data, [p.x, p.y, p.z]);
        }}
        onDoubleClick={(e) => { e.stopPropagation(); onEnter(data); }}
      >
        <sphereGeometry args={[data.size, 48, 48]} />
        <meshStandardMaterial
          color="#0a0e1a" emissive={data.color}
          emissiveIntensity={hovered ? 0.95 : 0.34} roughness={0.5} metalness={0.85}
        />
      </mesh>
      {/* fresnel atmosphere rim (additive, backside) */}
      <mesh scale={1.24}>
        <sphereGeometry args={[data.size, 40, 40]} />
        <meshBasicMaterial
          color={data.color}
          transparent
          opacity={hovered ? 0.32 : 0.16}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      {/* orbital ring showing mastery */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[data.size * 1.7, 0.012, 12, 64]} />
        <meshBasicMaterial color={data.color} transparent opacity={0.35 + (data.mastery / 100) * 0.5} />
      </mesh>
      {/* crisp DOM label — subject name */}
      <Html center distanceFactor={15} position={[0, data.size + 0.62, 0]} zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
        <div className="flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 bg-black/60 px-2.5 py-[3px] text-[11px] font-semibold tracking-tight text-white/95 shadow-lg backdrop-blur-sm">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: data.color }} />
          {data.name}
        </div>
      </Html>
    </group>
  );
}

/* ----------------------------- camera rig ---------------------------- */
function CameraRig({ target }: { target: [number, number, number] | null }) {
  const { camera, controls } = useThree();
  const home = useRef(new THREE.Vector3(0, 7, 20));
  const desiredPos = useRef(new THREE.Vector3());
  const desiredTgt = useRef(new THREE.Vector3());
  useFrame(() => {
    const c = controls as unknown as { target: THREE.Vector3; update: () => void } | null;
    if (target) {
      const p = new THREE.Vector3(target[0], target[1], target[2]);
      const dir = p.clone().normalize();
      desiredPos.current.copy(p).add(dir.multiplyScalar(4)).add(new THREE.Vector3(0, 1.5, 0));
      desiredTgt.current.copy(p);
    } else {
      desiredPos.current.copy(home.current);
      desiredTgt.current.set(0, 0, 0);
    }
    camera.position.lerp(desiredPos.current, 0.06);
    if (c) { c.target.lerp(desiredTgt.current, 0.08); c.update(); }
  });
  return null;
}

/* --------------------------- parallax + rings ------------------------ */
function ParallaxGroup({ frozen, children }: { frozen: boolean; children: React.ReactNode }) {
  const g = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!g.current || frozen) return;
    g.current.rotation.y += (state.pointer.x * 0.3 - g.current.rotation.y) * 0.03;
    g.current.rotation.x += (-state.pointer.y * 0.18 - g.current.rotation.x) * 0.03;
  });
  return <group ref={g}>{children}</group>;
}

function OrbitRings({ planets }: { planets: PlanetData[] }) {
  return (
    <group>
      {planets.map((p) => (
        <mesh key={p.id} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[p.radius, 0.006, 8, 160]} />
          <meshBasicMaterial color={p.color} transparent opacity={0.13} />
        </mesh>
      ))}
    </group>
  );
}

/* --------------------------- subject intelligence -------------------- */
function deriveConsole(p: PlanetData) {
  const m = p.mastery;
  const diff = Math.max(
    1,
    Math.min(
      5,
      (p.credits >= 4 ? 3 : 2) +
        (p.hasLab ? 1 : 0) +
        (p.tags.some((t) => ["numerical-heavy", "placement-critical", "theory"].includes(t)) ? 1 : 0),
    ),
  );
  const revision = m < 40 ? "High" : m < 70 ? "Medium" : "Low";
  const revisionTone = m < 40 ? "#f59e0b" : m < 70 ? "#c7d2fe" : "#34d399";
  const readiness = m >= 80 ? "Exam-Ready" : m >= 60 ? "On Track" : m >= 40 ? "Developing" : "Foundational";
  const rec =
    m < 40
      ? "Run a diagnostic mock test to set a baseline, then target the highest-weightage unit first."
      : m < 70
        ? "Reinforce weak units with spaced revision and timed PYQ practice."
        : "Sustain mastery with light spaced repetition and full-length mocks.";
  return { m, diff, revision, revisionTone, readiness, rec };
}

/* --------------------------- main component -------------------------- */
export default function SubjectUniverse({
  subjects, masteryById, accent = "#6366f1",
}: {
  subjects: SubjectMeta[];
  masteryById: Record<string, number>;
  accent?: string;
}) {
  const router = useRouter();
  const [hovered, setHovered] = useState<PlanetData | null>(null);
  const [selected, setSelected] = useState<PlanetData | null>(null);
  const [flyTarget, setFlyTarget] = useState<[number, number, number] | null>(null);

  const planets: PlanetData[] = useMemo(() => {
    const n = subjects.length;
    return subjects.map((s, i) => ({
      ...s,
      color: hexFor(s.color),
      radius: 5.5 + i * (7.5 / Math.max(1, n - 1)) + (i % 2 ? 0.6 : 0),
      speed: (0.12 + (i % 3) * 0.04) * (i % 2 ? 1 : -1) * 0.28,
      phase: (i / n) * Math.PI * 2,
      size: 0.5 + (s.credits / 4) * 0.25,
      mastery: masteryById[s.id] ?? 0,
    }));
  }, [subjects, masteryById]);

  const onSelect = (s: PlanetData, pos: [number, number, number]) => { setSelected(s); setFlyTarget(pos); };
  const close = () => { setSelected(null); setFlyTarget(null); };
  const avgMastery = useMemo(
    () => (planets.length ? Math.round(planets.reduce((a, p) => a + p.mastery, 0) / planets.length) : 0),
    [planets],
  );

  return (
    <div className="relative h-[600px] w-full overflow-hidden rounded-3xl border border-white/10">
      <Canvas
        camera={{ position: [0, 7, 20], fov: 55 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        onPointerMissed={close}
      >
        <ambientLight intensity={0.32} />
        <directionalLight position={[6, 10, 6]} intensity={0.7} color="#c7d2fe" />
        <directionalLight position={[-8, -4, -6]} intensity={0.25} color="#22d3ee" />
        <ParallaxGroup frozen={selected !== null}>
          <AICore />
          {planets.map((p) => (
            <Planet
              key={p.id}
              data={p}
              frozen={selected !== null}
              hovered={hovered?.id === p.id || selected?.id === p.id}
              onHover={setHovered}
              onSelect={onSelect}
              onEnter={(s) => router.push(`/academic/subject/${s.id}`)}
            />
          ))}
        </ParallaxGroup>
        <CameraRig target={flyTarget} />
        <OrbitControls makeDefault enablePan={false} enableDamping minDistance={5} maxDistance={34} autoRotate={false} />
        <EffectComposer multisampling={0}>
          <Bloom intensity={0.7} luminanceThreshold={0.25} luminanceSmoothing={0.9} mipmapBlur radius={0.5} />
          <Vignette offset={0.28} darkness={0.92} />
        </EffectComposer>
      </Canvas>

      {/* vignette for depth */}
      <div className="pointer-events-none absolute inset-0" style={{ boxShadow: "inset 0 0 140px 40px rgba(0,0,0,0.55)" }} />

      {/* HUD */}
      <div className="pointer-events-none absolute left-4 top-4 rounded-2xl border border-white/10 bg-black/40 px-4 py-2 text-white backdrop-blur">
        <div className="text-[10px] uppercase tracking-wider text-white/50">Galaxy status</div>
        <div className="text-sm font-bold tabular-nums">{planets.length} subjects · {avgMastery}% avg mastery</div>
      </div>

      {/* hovered chip */}
      {hovered && !selected && (
        <div className="pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 rounded-full border border-white/10 bg-black/50 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur">
          {hovered.name} · {hovered.mastery}% mastered
        </div>
      )}

      {/* selected planet console */}
      <AnimatePresence>
        {selected && (() => {
          const c = deriveConsole(selected);
          const Tile = ({ icon: Ic, label, value, tone }: { icon: typeof Gauge; label: string; value: string; tone?: string }) => (
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
              <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-white/40">
                <Ic className="h-3 w-3" /> {label}
              </div>
              <div className="mt-1 text-sm font-semibold tabular-nums" style={{ color: tone ?? "#fff" }}>{value}</div>
            </div>
          );
          return (
            <motion.div
              initial={{ opacity: 0, x: 28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 28 }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
              className="absolute right-4 top-4 max-h-[92%] w-[19.5rem] max-w-[88%] overflow-y-auto rounded-2xl border border-white/10 bg-[#0a0a14]/80 p-5 text-white shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] backdrop-blur-2xl"
              style={{ boxShadow: `inset 0 1px 0 rgba(255,255,255,0.08), 0 0 0 1px ${selected.color}22, 0 30px 80px -20px rgba(0,0,0,0.8)` }}
            >
              <button onClick={close} aria-label="Close" className="absolute right-3 top-3 text-white/50 hover:text-white">
                <X className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-2">
                <span className="rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider" style={{ background: `${selected.color}22`, color: selected.color }}>
                  {selected.shortName}
                </span>
                <span className="text-[10px] uppercase tracking-wider text-white/40">Semester {selected.semester}</span>
              </div>
              <h3 className="mt-2 text-lg font-bold leading-tight">{selected.name}</h3>
              <p className="text-xs text-white/45">{selected.code} · {selected.credits} credits · {selected.unitCount} units</p>

              {/* mastery + progress bars */}
              <div className="mt-4 space-y-2.5">
                <div>
                  <div className="flex justify-between text-[11px] text-white/60"><span>Mastery</span><span className="tabular-nums">{c.m}%</span></div>
                  <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div className="h-1.5 rounded-full" style={{ background: `linear-gradient(90deg, ${selected.color}, #a5b4fc)` }}
                      initial={{ width: 0 }} animate={{ width: `${c.m}%` }} transition={{ duration: 0.6, ease: "easeOut" }} />
                  </div>
                </div>
              </div>

              {/* enterprise metric grid */}
              <div className="mt-4 grid grid-cols-2 gap-2">
                <Tile icon={Gauge} label="Readiness" value={c.readiness} tone="#a5b4fc" />
                <Tile icon={ShieldAlert} label="Revision" value={c.revision} tone={c.revisionTone} />
                <Tile icon={TrendingUp} label="Difficulty" value={`${c.diff} / 5`} />
                <Tile icon={Layers} label="Topic depth" value={`${selected.topicCount} topics`} />
                <Tile icon={FlaskConical} label="Lab / Practical" value={selected.hasLab ? "Active" : "None"} tone={selected.hasLab ? "#34d399" : "#64748b"} />
                <Tile icon={ClipboardList} label="Next action" value="Mock test" />
              </div>

              {/* smart recommendation */}
              <div className="mt-4 rounded-xl border border-indigo-400/20 bg-indigo-400/[0.06] p-3">
                <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-indigo-300">
                  <Zap className="h-3 w-3" /> Smart recommendation
                </div>
                <p className="mt-1 text-xs leading-relaxed text-white/70">{c.rec}</p>
              </div>

              {/* actions */}
              <div className="mt-4 space-y-2">
                <button onClick={() => router.push(`/academic/subject/${selected.id}`)}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl py-2 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
                  style={{ background: `linear-gradient(120deg, ${selected.color}, #4f46e5)` }}>
                  Enter learning space <ArrowRight className="h-4 w-4" />
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <button onClick={() => router.push("/academic/mock-tests")}
                    className="flex items-center justify-center gap-1 rounded-xl border border-white/10 bg-white/[0.04] py-1.5 text-xs font-medium text-white/80 transition-colors hover:bg-white/10">
                    <BrainCircuit className="h-3.5 w-3.5" /> Mock test
                  </button>
                  <button onClick={() => router.push("/academic/study-plan")}
                    className="flex items-center justify-center gap-1 rounded-xl border border-white/10 bg-white/[0.04] py-1.5 text-xs font-medium text-white/80 transition-colors hover:bg-white/10">
                    <Route className="h-3.5 w-3.5" /> Roadmap
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })()}
      </AnimatePresence>

      <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/40 px-3 py-1 text-[11px] font-medium text-white/70 backdrop-blur">
        {selected ? "Click empty space or ✕ to return · drag to orbit" : "Hover · click to fly in · double-click to enter · scroll to zoom"}
      </div>
    </div>
  );
}

"use client";

import React, { useMemo, useRef, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import { generateMockGraph, getMasteryColorRGB, GraphNode, GraphEdge } from "@/lib/academic/graph-utils";

// --------------------------- Camera Rig ---------------------------
function CameraRig({ targetPos, targetDist = 60 }: { targetPos: THREE.Vector3 | null; targetDist?: number }) {
  const { camera, controls } = useThree();
  const desiredPos = useRef(new THREE.Vector3(0, 0, 500));
  const desiredTgt = useRef(new THREE.Vector3(0, 0, 0));
  
  useFrame(() => {
    const c = controls as any;
    if (targetPos) {
      const p = targetPos.clone();
      const dir = camera.position.clone().sub(p).normalize();
      desiredPos.current.copy(p).add(dir.multiplyScalar(targetDist));
      desiredTgt.current.copy(p);
    } else {
      desiredPos.current.set(0, 50, 500);
      desiredTgt.current.set(0, 0, 0);
    }
    camera.position.lerp(desiredPos.current, 0.05);
    if (c) {
      c.target.lerp(desiredTgt.current, 0.05);
      c.update();
    }
  });
  return null;
}

// --------------------------- Edge rendering ---------------------------
function Edges({ nodes, edges, filterMode, timeIndex }: { nodes: GraphNode[]; edges: GraphEdge[]; filterMode: string; timeIndex: number }) {
  const lineGeom = useMemo(() => {
    const nodeMap = new Map(nodes.map(n => [n.id, n]));
    const positions: number[] = [];
    
    edges.forEach(edge => {
      const s = nodeMap.get(edge.source);
      const t = nodeMap.get(edge.target);
      if (s && t) {
        // Apply filtering logic to edges (hide if either node is hidden)
        let show = true;
        if (filterMode === 'weak') {
          if (s.history[timeIndex] > 50 || t.history[timeIndex] > 50) show = false;
        } else if (filterMode === 'exam') {
          if (!s.isExamRelevant || !t.isExamRelevant) show = false;
        }

        if (show) {
          positions.push(s.x, s.y, s.z);
          positions.push(t.x, t.y, t.z);
        }
      }
    });
    
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    return geom;
  }, [nodes, edges, filterMode, timeIndex]);

  return (
    <lineSegments geometry={lineGeom}>
      <lineBasicMaterial color="#334155" transparent opacity={0.3} />
    </lineSegments>
  );
}

// --------------------------- Instanced Nodes ---------------------------
function InstancedNodes({ 
  nodes, 
  timeIndex, 
  filterMode, 
  onNodeClick 
}: { 
  nodes: GraphNode[]; 
  timeIndex: number; 
  filterMode: string;
  onNodeClick: (node: GraphNode, pos: THREE.Vector3) => void;
}) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const colorArray = useMemo(() => new Float32Array(nodes.length * 3), [nodes.length]);
  
  // Update instances based on time/filters
  useEffect(() => {
    if (!meshRef.current) return;
    
    const dummy = new THREE.Object3D();
    const mesh = meshRef.current;
    
    nodes.forEach((node, i) => {
      let isVisible = true;
      const mastery = node.history[timeIndex];
      
      if (filterMode === 'weak' && mastery > 50) isVisible = false;
      if (filterMode === 'exam' && !node.isExamRelevant) isVisible = false;
      
      const scale = isVisible ? node.size : 0;
      dummy.position.set(node.x, node.y, node.z);
      dummy.scale.set(scale, scale, scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      
      const rgb = getMasteryColorRGB(mastery);
      colorArray[i * 3] = rgb[0];
      colorArray[i * 3 + 1] = rgb[1];
      colorArray[i * 3 + 2] = rgb[2];
    });
    
    mesh.instanceMatrix.needsUpdate = true;
    mesh.geometry.setAttribute('color', new THREE.InstancedBufferAttribute(colorArray, 3));
  }, [nodes, timeIndex, filterMode, colorArray]);

  return (
    <instancedMesh 
      ref={meshRef} 
      args={[undefined, undefined, nodes.length]}
      onClick={(e) => {
        e.stopPropagation();
        if (e.instanceId !== undefined) {
          const node = nodes[e.instanceId];
          const pos = new THREE.Vector3(node.x, node.y, node.z);
          onNodeClick(node, pos);
        }
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
      }}
    >
      <sphereGeometry args={[1, 16, 16]} />
      <meshStandardMaterial 
        vertexColors 
        roughness={0.4} 
        metalness={0.6}
        emissiveIntensity={0.8}
      />
    </instancedMesh>
  );
}

// --------------------------- Main Graph Component ---------------------------
export default function KnowledgeGraph3D({ 
  filterMode, 
  timeIndex,
  onSelectNode
}: { 
  filterMode: string; 
  timeIndex: number;
  onSelectNode: (node: GraphNode | null) => void;
}) {
  const { nodes, edges } = useMemo(() => generateMockGraph(), []);
  const [targetPos, setTargetPos] = useState<THREE.Vector3 | null>(null);
  const [targetDist, setTargetDist] = useState(60);
  
  const handleNodeClick = (node: GraphNode, pos: THREE.Vector3) => {
    setTargetPos(pos);
    // Zoom in closer for smaller nodes
    setTargetDist(node.level === 0 ? 150 : node.level === 1 ? 80 : 30);
    onSelectNode(node);
  };

  const handlePointerMissed = () => {
    setTargetPos(null);
    onSelectNode(null);
  };

  return (
    <div className="absolute inset-0 bg-[#020617]">
      <Canvas
        camera={{ position: [0, 50, 500], fov: 60, near: 1, far: 2000 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, powerPreference: "high-performance" }}
        onPointerMissed={handlePointerMissed}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[100, 100, 50]} intensity={1.2} />
        <directionalLight position={[-100, -100, -50]} intensity={0.3} color="#22d3ee" />
        
        <InstancedNodes 
          nodes={nodes} 
          timeIndex={timeIndex} 
          filterMode={filterMode} 
          onNodeClick={handleNodeClick} 
        />
        
        <Edges 
          nodes={nodes} 
          edges={edges} 
          filterMode={filterMode} 
          timeIndex={timeIndex} 
        />
        
        <CameraRig targetPos={targetPos} targetDist={targetDist} />
        <OrbitControls 
          makeDefault 
          enableDamping 
          dampingFactor={0.05} 
          maxDistance={800} 
          minDistance={10} 
        />
        
        <EffectComposer multisampling={0}>
          <Bloom intensity={1.5} luminanceThreshold={0.2} luminanceSmoothing={0.9} mipmapBlur />
          <Vignette offset={0.3} darkness={0.8} />
        </EffectComposer>
      </Canvas>
    </div>
  );
}

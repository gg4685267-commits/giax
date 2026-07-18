"use client";

import React, { useState } from "react";
import KnowledgeGraph3D from "@/components/three/knowledge-graph-3d";
import { GraphOverlay } from "@/components/three/graph-overlay";
import { GraphNode } from "@/lib/academic/graph-utils";

export default function Universe3DPage() {
  const [filterMode, setFilterMode] = useState("all");
  const [timeIndex, setTimeIndex] = useState(11);
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(null);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-slate-950">
      <GraphOverlay 
        filterMode={filterMode} 
        setFilterMode={setFilterMode}
        timeIndex={timeIndex}
        setTimeIndex={setTimeIndex}
        selectedNode={selectedNode}
        onCloseNode={() => setSelectedNode(null)}
      />
      <KnowledgeGraph3D 
        filterMode={filterMode} 
        timeIndex={timeIndex} 
        onSelectNode={setSelectedNode}
      />
    </div>
  );
}

export type GraphNode = {
  id: string;
  name: string;
  group: string;     // Subject/Cluster (e.g. Physics)
  level: number;     // 0 = Subject, 1 = Unit, 2 = Topic, 3 = Note
  x: number;
  y: number;
  z: number;
  size: number;
  mastery: number;   // Current mastery (0-100)
  history: number[]; // Mastery over last N weeks
  parentId: string | null;
  isExamRelevant: boolean;
};

export type GraphEdge = {
  source: string;
  target: string;
};

// Colors based on mastery level
// Gray: untouched (0)
// Teal: learning (1-50)
// Amber: practiced (51-89)
// Emerald: mastered (90-100)
export function getMasteryColor(mastery: number): string {
  if (mastery === 0) return "#475569"; // slate-600
  if (mastery <= 50) return "#0d9488"; // teal-600
  if (mastery <= 89) return "#d97706"; // amber-600
  return "#059669"; // emerald-600
}

export function getMasteryColorRGB(mastery: number): [number, number, number] {
  if (mastery === 0) return [71 / 255, 85 / 255, 105 / 255];
  if (mastery <= 50) return [13 / 255, 148 / 255, 136 / 255];
  if (mastery <= 89) return [217 / 255, 119 / 255, 6 / 255];
  return [5 / 255, 150 / 255, 105 / 255];
}

// Generate a hierarchical clustered layout of 10,000 nodes
export function generateMockGraph(): { nodes: GraphNode[]; edges: GraphEdge[] } {
  const nodes: GraphNode[] = [];
  const edges: GraphEdge[] = [];
  
  const subjects = ["Physics", "Chemistry", "Mathematics", "Biology", "Computer Science"];
  
  let idCounter = 0;
  
  // Create 5 main subjects
  subjects.forEach((subject, sIdx) => {
    const sId = `s-${idCounter++}`;
    const sX = (Math.random() - 0.5) * 400;
    const sY = (Math.random() - 0.5) * 400;
    const sZ = (Math.random() - 0.5) * 400;
    
    nodes.push({
      id: sId,
      name: subject,
      group: subject,
      level: 0,
      x: sX,
      y: sY,
      z: sZ,
      size: 8,
      mastery: Math.floor(Math.random() * 100),
      history: Array.from({ length: 12 }, () => Math.floor(Math.random() * 100)),
      parentId: null,
      isExamRelevant: true
    });

    // Create 10 Units per subject
    for (let u = 0; u < 10; u++) {
      const uId = `u-${idCounter++}`;
      const uX = sX + (Math.random() - 0.5) * 150;
      const uY = sY + (Math.random() - 0.5) * 150;
      const uZ = sZ + (Math.random() - 0.5) * 150;
      
      nodes.push({
        id: uId,
        name: `${subject} Unit ${u + 1}`,
        group: subject,
        level: 1,
        x: uX,
        y: uY,
        z: uZ,
        size: 5,
        mastery: Math.floor(Math.random() * 100),
        history: Array.from({ length: 12 }, () => Math.floor(Math.random() * 100)),
        parentId: sId,
        isExamRelevant: Math.random() > 0.2
      });
      edges.push({ source: sId, target: uId });

      // Create 20 Topics per Unit
      for (let t = 0; t < 20; t++) {
        const tId = `t-${idCounter++}`;
        const tX = uX + (Math.random() - 0.5) * 50;
        const tY = uY + (Math.random() - 0.5) * 50;
        const tZ = uZ + (Math.random() - 0.5) * 50;
        
        nodes.push({
          id: tId,
          name: `Topic ${t + 1}`,
          group: subject,
          level: 2,
          x: tX,
          y: tY,
          z: tZ,
          size: 3,
          mastery: Math.floor(Math.random() * 100),
          history: Array.from({ length: 12 }, () => Math.floor(Math.random() * 100)),
          parentId: uId,
          isExamRelevant: Math.random() > 0.4
        });
        edges.push({ source: uId, target: tId });

        // Create 10 Notes per Topic (Total: 5 * 10 * 20 * 10 = 10,000 nodes)
        for (let n = 0; n < 10; n++) {
          const nId = `n-${idCounter++}`;
          const nX = tX + (Math.random() - 0.5) * 15;
          const nY = tY + (Math.random() - 0.5) * 15;
          const nZ = tZ + (Math.random() - 0.5) * 15;
          
          nodes.push({
            id: nId,
            name: `Note ${n + 1}`,
            group: subject,
            level: 3,
            x: nX,
            y: nY,
            z: nZ,
            size: 1.5,
            mastery: Math.floor(Math.random() * 101), // 0 to 100
            history: Array.from({ length: 12 }, () => Math.floor(Math.random() * 101)),
            parentId: tId,
            isExamRelevant: Math.random() > 0.5
          });
          edges.push({ source: tId, target: nId });
        }
      }
    }
  });

  return { nodes, edges };
}

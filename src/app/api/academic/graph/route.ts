import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    if (!prisma) {
      return NextResponse.json({ nodes: [], links: [], categories: [] });
    }

    // Fetch all topics and their prerequisites
    const topics = await prisma.topic.findMany({
      include: {
        prerequisites: {
          select: { id: true, name: true }
        },
        unit: {
          include: {
            subject: true
          }
        },
        progress: true
      }
    });

    // Format data for ECharts graph
    const nodes = topics.map(topic => {
      // Calculate a pseudo-mastery score based on progress for visualization color/size
      const latestProgress = topic.progress?.[0]; 
      const score = latestProgress?.score ?? 0;
      let category = 0; // Default: Not Started
      
      if (latestProgress?.status === "MASTERED") category = 2;
      else if (latestProgress?.status === "IN_PROGRESS") category = 1;

      return {
        id: topic.id,
        name: topic.name,
        category: category,
        value: score,
        symbolSize: Math.max(20, (score / 100) * 50 + 20), // Size based on score
        itemStyle: {
          color: category === 2 ? '#22c55e' : category === 1 ? '#eab308' : '#64748b'
        },
        // Tooltip data
        subjectName: topic.unit?.subject?.name,
        unitName: topic.unit?.name
      };
    });

    const links = [];
    for (const topic of topics) {
      for (const prereq of topic.prerequisites) {
        links.push({
          source: prereq.id,
          target: topic.id,
          lineStyle: {
            curveness: 0.2
          }
        });
      }
    }

    return NextResponse.json({
      nodes,
      links,
      categories: [
        { name: 'Not Started' },
        { name: 'In Progress' },
        { name: 'Mastered' }
      ]
    });
  } catch (error: any) {
    console.error("Graph API Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch graph data" },
      { status: 500 }
    );
  }
}

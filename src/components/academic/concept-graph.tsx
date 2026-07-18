"use client";

import { useEffect, useState, useRef } from "react";
import ReactECharts from "echarts-for-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2 } from "lucide-react";
import { useTheme } from "next-themes";

export function ConceptGraph() {
  const [data, setData] = useState<{ nodes: any[]; links: any[]; categories: any[] } | null>(null);
  const [loading, setLoading] = useState(true);
  const { theme } = useTheme();

  useEffect(() => {
    async function fetchGraph() {
      try {
        const res = await fetch("/api/academic/graph");
        const json = await res.json();
        
        // If DB is empty, let's provide some mock data to show the visualization
        if (!json.nodes || json.nodes.length === 0) {
          const mockNodes = [
            { id: "1", name: "Variables & Types", category: 2, symbolSize: 50, itemStyle: { color: '#22c55e' } },
            { id: "2", name: "Control Flow", category: 2, symbolSize: 45, itemStyle: { color: '#22c55e' } },
            { id: "3", name: "Functions", category: 1, symbolSize: 40, itemStyle: { color: '#eab308' } },
            { id: "4", name: "Arrays & Strings", category: 1, symbolSize: 35, itemStyle: { color: '#eab308' } },
            { id: "5", name: "Pointers", category: 0, symbolSize: 30, itemStyle: { color: '#64748b' } },
            { id: "6", name: "Memory Management", category: 0, symbolSize: 30, itemStyle: { color: '#64748b' } },
            { id: "7", name: "Data Structures", category: 0, symbolSize: 60, itemStyle: { color: '#64748b' } },
          ];
          const mockLinks = [
            { source: "1", target: "3" },
            { source: "2", target: "3" },
            { source: "3", target: "4" },
            { source: "3", target: "5" },
            { source: "5", target: "6" },
            { source: "4", target: "7" },
            { source: "5", target: "7" },
          ];
          setData({ nodes: mockNodes, links: mockLinks, categories: [{name: 'Not Started'}, {name: 'In Progress'}, {name: 'Mastered'}] });
        } else {
          setData(json);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    fetchGraph();
  }, []);

  if (loading) {
    return (
      <Card className="w-full h-[600px] flex flex-col items-center justify-center bg-muted/20">
        <Loader2 className="w-8 h-8 animate-spin text-primary mb-4" />
        <p className="text-muted-foreground">Mapping Knowledge Universe...</p>
      </Card>
    );
  }

  if (!data) {
    return (
      <Card className="w-full h-[600px] flex items-center justify-center">
        <p className="text-muted-foreground">Failed to load knowledge graph.</p>
      </Card>
    );
  }

  const option = {
    tooltip: {
      formatter: function (params: any) {
        if (params.dataType === 'node') {
          return `
            <div style="padding: 4px; border-radius: 4px;">
              <div style="font-weight: bold; margin-bottom: 4px;">${params.data.name}</div>
              ${params.data.subjectName ? `<div style="font-size: 12px; color: #666;">Subject: ${params.data.subjectName}</div>` : ''}
              <div style="font-size: 12px; color: #666;">Status: ${data.categories[params.data.category].name}</div>
            </div>
          `;
        }
        return '';
      }
    },
    legend: [{
      data: data.categories.map(a => a.name),
      textStyle: {
        color: theme === 'dark' ? '#cbd5e1' : '#334155'
      }
    }],
    animationDuration: 1500,
    animationEasingUpdate: 'quinticInOut',
    series: [
      {
        name: 'Knowledge Universe',
        type: 'graph',
        layout: 'force',
        data: data.nodes,
        links: data.links,
        categories: data.categories,
        roam: true,
        label: {
          show: true,
          position: 'right',
          formatter: '{b}',
          color: theme === 'dark' ? '#f8fafc' : '#0f172a'
        },
        force: {
          repulsion: 1000,
          edgeLength: [50, 200]
        },
        lineStyle: {
          color: 'source',
          curveness: 0.2,
          opacity: 0.6,
          width: 2
        },
        emphasis: {
          focus: 'adjacency',
          lineStyle: {
            width: 4
          }
        }
      }
    ]
  };

  return (
    <Card className="w-full h-[600px] relative overflow-hidden bg-background">
      <div className="absolute top-4 right-4 z-10 flex gap-2">
        <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20">Mastered</Badge>
        <Badge variant="outline" className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20">In Progress</Badge>
        <Badge variant="outline" className="bg-slate-500/10 text-slate-500 border-slate-500/20">Not Started</Badge>
      </div>
      <ReactECharts 
        option={option} 
        style={{ height: '100%', width: '100%' }} 
        opts={{ renderer: 'canvas' }}
      />
    </Card>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import { PremiumCard } from "@/components/ui/premium-card";
import { Button } from "@/components/ui/button";
import { ChevronRight, Target, Award, BookOpen, FileText, Mic } from "lucide-react";
import dynamic from "next/dynamic";

import { MockInterview } from "@/components/career/mock-interview";
import { ResumeBuilder } from "@/components/career/resume-builder";

// Dynamically import ECharts to reduce initial bundle size and avoid SSR issues
const ReactECharts = dynamic(() => import("echarts-for-react"), { ssr: false });

export default function CareerPage() {
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState("roadmap");

  useEffect(() => {
    setMounted(true);
  }, []);

  const chartOption = {
    tooltip: {},
    radar: {
      indicator: [
        { name: 'Frontend', max: 100 },
        { name: 'Backend', max: 100 },
        { name: 'Database', max: 100 },
        { name: 'DevOps', max: 100 },
        { name: 'System Design', max: 100 },
        { name: 'Algorithms', max: 100 }
      ],
      splitArea: {
        areaStyle: {
          color: ['rgba(0,0,0,0.05)', 'rgba(0,0,0,0.02)'],
          shadowColor: 'rgba(0, 0, 0, 0.2)',
          shadowBlur: 10
        }
      },
      axisLine: {
        lineStyle: {
          color: 'rgba(100, 100, 100, 0.2)'
        }
      },
      splitLine: {
        lineStyle: {
          color: 'rgba(100, 100, 100, 0.2)'
        }
      }
    },
    series: [{
      name: 'Skills',
      type: 'radar',
      data: [
        {
          value: [85, 60, 70, 40, 50, 75],
          name: 'Current Skills',
          itemStyle: { color: '#8884d8' },
          areaStyle: { opacity: 0.3 }
        },
        {
          value: [90, 80, 85, 70, 80, 85],
          name: 'Target (Full Stack Engineer)',
          itemStyle: { color: '#82ca9d' },
          areaStyle: { opacity: 0.1 },
          lineStyle: { type: 'dashed' }
        }
      ]
    }]
  };

  const steps = [
    { title: "Master React Hooks", category: "Frontend", status: "completed" },
    { title: "Build a REST API in Node.js", category: "Backend", status: "in-progress" },
    { title: "Learn Docker Basics", category: "DevOps", status: "todo" },
    { title: "System Design Fundamentals", category: "Architecture", status: "todo" },
  ];

  return (
    <div className="animate-in-slide space-y-8 p-6 max-w-6xl mx-auto h-full flex flex-col">
      <div className="flex flex-col gap-2 shrink-0">
        <h1 className="text-4xl font-bold tracking-tight">Career System</h1>
        <p className="text-muted-foreground">Visualize your skills gap, tailor your resume, and ace your interviews.</p>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto shrink-0 pb-2 border-b border-border/50">
        <Button 
          variant={activeTab === "roadmap" ? "default" : "ghost"} 
          onClick={() => setActiveTab("roadmap")}
          className="rounded-full px-6"
        >
          <Target className="w-4 h-4 mr-2" /> Skill Roadmap
        </Button>
        <Button 
          variant={activeTab === "resume" ? "default" : "ghost"} 
          onClick={() => setActiveTab("resume")}
          className="rounded-full px-6"
        >
          <FileText className="w-4 h-4 mr-2" /> ATS Resume Builder
        </Button>
        <Button 
          variant={activeTab === "interview" ? "default" : "ghost"} 
          onClick={() => setActiveTab("interview")}
          className="rounded-full px-6"
        >
          <Mic className="w-4 h-4 mr-2" /> Mock Interview
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto pb-8">
        {activeTab === "roadmap" && (
          <div className="grid md:grid-cols-3 gap-6 animate-in-fade">
        <PremiumCard className="md:col-span-2 flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Skill Graph (Radar)</h2>
            <div className="text-sm bg-primary/10 text-primary px-3 py-1 rounded-full font-medium">
              Target: Full Stack Engineer
            </div>
          </div>
          <div className="h-[400px] w-full flex items-center justify-center">
            {mounted ? (
              <ReactECharts 
                option={chartOption} 
                style={{ height: '100%', width: '100%' }} 
                opts={{ renderer: 'svg' }}
              />
            ) : (
              <div className="animate-pulse bg-secondary/50 w-full h-[300px] rounded-full max-w-[300px]" />
            )}
          </div>
        </PremiumCard>

        <div className="space-y-6">
          <PremiumCard gradient className="h-full">
            <h2 className="text-xl font-semibold mb-6">Action Plan</h2>
            <div className="space-y-4">
              {steps.map((step, idx) => (
                <div key={idx} className="flex gap-4 group">
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 
                      ${step.status === 'completed' ? 'bg-green-500/20 border-green-500 text-green-600' : 
                        step.status === 'in-progress' ? 'bg-blue-500/20 border-blue-500 text-blue-600' : 
                        'bg-secondary border-border text-muted-foreground'}`}
                    >
                      {step.status === 'completed' ? <Award className="w-4 h-4" /> : 
                       step.status === 'in-progress' ? <Target className="w-4 h-4" /> : 
                       <BookOpen className="w-4 h-4" />}
                    </div>
                    {idx !== steps.length - 1 && (
                      <div className="w-0.5 h-12 bg-border group-hover:bg-primary/20 transition-colors mt-2" />
                    )}
                  </div>
                  <div className="pt-1">
                    <h3 className={`font-medium ${step.status === 'completed' ? 'line-through text-muted-foreground' : ''}`}>
                      {step.title}
                    </h3>
                    <p className="text-xs text-muted-foreground">{step.category}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <Button className="w-full mt-8" variant="outline">
              Generate New Roadmap <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </PremiumCard>
        </div>
      </div>
        )}

        {activeTab === "resume" && (
          <div className="animate-in-fade">
            <ResumeBuilder />
          </div>
        )}

        {activeTab === "interview" && (
          <div className="animate-in-fade max-w-3xl mx-auto">
            <MockInterview />
          </div>
        )}
      </div>
    </div>
  );
}

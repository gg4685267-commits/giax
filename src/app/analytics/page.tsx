"use client";

import React, { useState, useEffect } from "react";
import { PremiumCard } from "@/components/ui/premium-card";
import { TrendingUp, Clock, Target, Calendar } from "lucide-react";
import dynamic from "next/dynamic";
import { ExamCountdown } from "@/components/exam-countdown";

const ReactECharts = dynamic(() => import("echarts-for-react"), { ssr: false });

export default function AnalyticsPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const studyTimeOption = {
    tooltip: { trigger: 'axis' },
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
    xAxis: { type: 'category', data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], axisLine: { lineStyle: { color: 'rgba(100,100,100,0.2)' } } },
    yAxis: { type: 'value', axisLine: { show: false }, splitLine: { lineStyle: { color: 'rgba(100,100,100,0.1)', type: 'dashed' } } },
    series: [
      {
        name: 'Hours Studied',
        type: 'bar',
        data: [2.5, 3.8, 1.2, 4.0, 5.5, 2.0, 3.2],
        itemStyle: { color: '#8884d8', borderRadius: [4, 4, 0, 0] }
      }
    ]
  };

  const performanceOption = {
    tooltip: { trigger: 'axis' },
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
    xAxis: { type: 'category', data: ['Week 1', 'Week 2', 'Week 3', 'Week 4'], axisLine: { lineStyle: { color: 'rgba(100,100,100,0.2)' } } },
    yAxis: { type: 'value', axisLine: { show: false }, splitLine: { lineStyle: { color: 'rgba(100,100,100,0.1)' } } },
    series: [
      {
        name: 'Mock Interview Score',
        type: 'line',
        smooth: true,
        data: [65, 72, 80, 88],
        lineStyle: { width: 4, color: '#82ca9d' },
        itemStyle: { color: '#82ca9d' },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [{ offset: 0, color: 'rgba(130,202,157,0.5)' }, { offset: 1, color: 'rgba(130,202,157,0)' }]
          }
        }
      }
    ]
  };

  return (
    <div className="animate-in-slide space-y-8 p-6 max-w-7xl mx-auto h-full">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-bold tracking-tight">Analytics Dashboard</h1>
        <p className="text-muted-foreground">Track your study velocity and placement readiness metrics.</p>
      </div>

      <ExamCountdown />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          { title: "Weekly Study Time", value: "22.2 hrs", icon: <Clock className="w-5 h-5 text-blue-500" /> },
          { title: "Resume ATS Average", value: "88/100", icon: <Target className="w-5 h-5 text-green-500" /> },
          { title: "Mock Interview Avg", value: "8.2/10", icon: <TrendingUp className="w-5 h-5 text-purple-500" /> },
          { title: "Study Streak", value: "12 Days", icon: <Calendar className="w-5 h-5 text-orange-500" /> },
        ].map((stat, i) => (
          <PremiumCard key={i} className="flex flex-row items-center justify-between p-6">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">{stat.title}</p>
              <h2 className="text-3xl font-bold">{stat.value}</h2>
            </div>
            <div className="bg-secondary p-3 rounded-full">{stat.icon}</div>
          </PremiumCard>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <PremiumCard className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold">Study Velocity</h2>
          <div className="h-[300px] w-full">
            {mounted ? <ReactECharts option={studyTimeOption} style={{ height: '100%', width: '100%' }} /> : <div className="animate-pulse bg-secondary/50 w-full h-full rounded-xl" />}
          </div>
        </PremiumCard>
        <PremiumCard className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold">Placement Readiness</h2>
          <div className="h-[300px] w-full">
            {mounted ? <ReactECharts option={performanceOption} style={{ height: '100%', width: '100%' }} /> : <div className="animate-pulse bg-secondary/50 w-full h-full rounded-xl" />}
          </div>
        </PremiumCard>
      </div>
    </div>
  );
}

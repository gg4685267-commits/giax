"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { PremiumCard } from "@/components/ui/premium-card";
import type { DayPoint, AccuracyPoint, MasteryBucket } from "@/server/services/analytics-intel";

const ReactECharts = dynamic(() => import("echarts-for-react"), { ssr: false });

/**
 * Charts render ONLY what the caller measured. Each accepts an `empty` flag and
 * shows an explanatory placeholder instead of a curve when there is nothing to
 * plot — an invented trend line is worse than a blank panel.
 */

const AXIS = { lineStyle: { color: "rgba(120,120,120,0.25)" } };
const SPLIT = { lineStyle: { color: "rgba(120,120,120,0.12)", type: "dashed" as const } };

function Frame({
  title,
  subtitle,
  empty,
  emptyHint,
  children,
}: {
  title: string;
  subtitle: string;
  empty: boolean;
  emptyHint: string;
  children: React.ReactNode;
}) {
  return (
    <PremiumCard className="flex flex-col gap-3">
      <div>
        <h2 className="text-lg font-semibold">{title}</h2>
        <p className="text-xs text-muted-foreground">{subtitle}</p>
      </div>
      <div className="h-[280px] w-full">
        {empty ? (
          <div className="flex h-full items-center justify-center rounded-xl border border-dashed border-border/60 px-6 text-center text-sm text-muted-foreground">
            {emptyHint}
          </div>
        ) : (
          children
        )}
      </div>
    </PremiumCard>
  );
}

export function AnalyticsCharts({
  studyByDay,
  accuracyTrend,
  masteryDistribution,
  hasStudyData,
  hasAnswerData,
}: {
  studyByDay: DayPoint[];
  accuracyTrend: AccuracyPoint[];
  masteryDistribution: MasteryBucket[];
  hasStudyData: boolean;
  hasAnswerData: boolean;
}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const skeleton = <div className="h-full w-full animate-pulse rounded-xl bg-secondary/50" />;

  const studyOption = {
    tooltip: { trigger: "axis", valueFormatter: (v: number) => `${v} min` },
    grid: { left: "3%", right: "4%", bottom: "3%", top: "8%", containLabel: true },
    xAxis: { type: "category", data: studyByDay.map((d) => d.label), axisLine: AXIS },
    yAxis: { type: "value", name: "min", axisLine: { show: false }, splitLine: SPLIT },
    series: [
      {
        name: "Minutes studied",
        type: "bar",
        data: studyByDay.map((d) => d.minutes),
        itemStyle: { color: "#f97316", borderRadius: [4, 4, 0, 0] },
      },
    ],
  };

  const accuracyOption = {
    tooltip: {
      trigger: "axis",
      formatter: (p: { dataIndex: number }[]) => {
        const i = p[0]?.dataIndex ?? 0;
        const pt = accuracyTrend[i];
        return pt ? `${pt.label}<br/>${pt.accuracy.toFixed(1)}% over ${pt.answers} answers` : "";
      },
    },
    grid: { left: "3%", right: "4%", bottom: "3%", top: "8%", containLabel: true },
    xAxis: { type: "category", data: accuracyTrend.map((d) => d.label), axisLine: AXIS },
    yAxis: { type: "value", max: 100, name: "%", axisLine: { show: false }, splitLine: SPLIT },
    series: [
      {
        name: "Accuracy",
        type: "line",
        smooth: true,
        data: accuracyTrend.map((d) => Number(d.accuracy.toFixed(1))),
        lineStyle: { width: 3, color: "#22c55e" },
        itemStyle: { color: "#22c55e" },
        areaStyle: { color: "rgba(34,197,94,0.10)" },
      },
    ],
  };

  const masteryOption = {
    tooltip: { trigger: "axis", valueFormatter: (v: number) => `${v} concepts` },
    grid: { left: "3%", right: "4%", bottom: "3%", top: "8%", containLabel: true },
    xAxis: { type: "category", data: masteryDistribution.map((b) => b.band), axisLine: AXIS },
    yAxis: { type: "value", axisLine: { show: false }, splitLine: SPLIT },
    series: [
      {
        name: "Concepts",
        type: "bar",
        data: masteryDistribution.map((b) => b.count),
        itemStyle: { color: "#60a5fa", borderRadius: [4, 4, 0, 0] },
      },
    ],
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Frame
        title="Study velocity"
        subtitle="Minutes logged per day — gaps are real, not smoothed away"
        empty={!hasStudyData}
        emptyHint="No study sessions logged yet. Start the timer on Study Log and this fills in."
      >
        {mounted ? <ReactECharts option={studyOption} style={{ height: "100%", width: "100%" }} /> : skeleton}
      </Frame>

      <Frame
        title="Accuracy trend"
        subtitle="Weekly correctness across every answer you've given"
        empty={!hasAnswerData || accuracyTrend.length === 0}
        emptyHint="No answers recorded yet. Take a mock test — each answer feeds this."
      >
        {mounted ? <ReactECharts option={accuracyOption} style={{ height: "100%", width: "100%" }} /> : skeleton}
      </Frame>

      <Frame
        title="Mastery distribution"
        subtitle="How your concepts spread across mastery bands"
        empty={masteryDistribution.every((b) => b.count === 0)}
        emptyHint="The knowledge model is cold. Answer questions and concepts populate these bands."
      >
        {mounted ? <ReactECharts option={masteryOption} style={{ height: "100%", width: "100%" }} /> : skeleton}
      </Frame>

    </div>
  );
}

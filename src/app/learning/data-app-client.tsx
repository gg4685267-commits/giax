"use client";

import * as React from "react";
import ReactECharts from "echarts-for-react";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import { COURSE_GEMS, getKPIs, HiddenGem } from "@/lib/data/second-year-courses";
import { StatsCard } from "@/components/ui/stats-card";
import { BookOpen, Star, Clock, Trophy, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function DataAppClient() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const kpis = getKPIs();
  const [selectedGem, setSelectedGem] = React.useState<HiddenGem | null>(null);

  // ECharts Config for Difficulty vs Hours
  const chartOption = {
    backgroundColor: "transparent",
    tooltip: {
      trigger: "axis",
      axisPointer: { type: "shadow" },
      backgroundColor: isDark ? "rgba(12, 12, 15, 0.95)" : "rgba(255, 255, 255, 0.95)",
      borderColor: isDark ? "#1e1e24" : "#e2e8f0",
      textStyle: { color: isDark ? "#fafafa" : "#0f172a" },
    },
    legend: {
      data: ["Difficulty", "Hours to Master"],
      textStyle: { color: isDark ? "#a1a1aa" : "#71717a" },
      top: 0
    },
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      containLabel: true,
    },
    xAxis: {
      type: "value",
      axisLabel: { color: isDark ? "#a1a1aa" : "#71717a" },
      splitLine: { lineStyle: { color: isDark ? "#27272a" : "#f4f4f5" } },
    },
    yAxis: {
      type: "category",
      data: COURSE_GEMS.map(g => g.id),
      axisLabel: { color: isDark ? "#a1a1aa" : "#71717a", fontFamily: "JetBrains Mono" },
    },
    series: [
      {
        name: "Difficulty",
        type: "bar",
        data: COURSE_GEMS.map(g => g.difficulty),
        itemStyle: { borderRadius: [0, 4, 4, 0], color: "#ef4444" },
      },
      {
        name: "Hours to Master",
        type: "bar",
        data: COURSE_GEMS.map(g => g.hoursToMaster),
        itemStyle: { borderRadius: [0, 4, 4, 0], color: "#3b82f6" },
      },
    ],
  };

  return (
    <div className="flex flex-col gap-6">
      {/* KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatsCard title="Total Hidden Gems" value={kpis.totalGems} icon={<Star className="h-4 w-4" />} />
        <StatsCard title="Avg. Difficulty" value={`${kpis.avgDifficulty} / 10`} icon={<Trophy className="h-4 w-4" />} />
        <StatsCard title="Total Hours" value={`${kpis.totalHours} hrs`} icon={<Clock className="h-4 w-4" />} />
        <StatsCard title="Top Category" value={kpis.topCategory} icon={<BookOpen className="h-4 w-4" />} />
      </div>

      {/* Main Content Split */}
      <div className="flex flex-col xl:flex-row gap-6 items-start relative h-[800px] xl:h-[600px]">
        {/* Left Side (Primary) - Charts & Table */}
        <div className={cn("flex flex-col gap-6 w-full transition-all duration-300 h-full", selectedGem ? "xl:w-2/3" : "w-full")}>
          
          <div className="bg-card rounded-xl border p-4 shadow-sm h-[300px] shrink-0">
            <h3 className="text-sm font-semibold mb-2">Complexity Distribution</h3>
            <ReactECharts option={chartOption} style={{ height: "100%", width: "100%" }} />
          </div>

          <div className="bg-card rounded-[12px] border shadow-sm overflow-hidden flex-1 flex flex-col">
            <div className="p-4 border-b bg-muted/50">
              <h3 className="text-sm font-semibold">Course Knowledge Index</h3>
            </div>
            <div className="overflow-auto flex-1">
              <table className="w-full text-sm text-left">
                <thead className="sticky top-0 bg-muted/90 backdrop-blur z-10 text-muted-foreground uppercase text-xs font-semibold">
                  <tr>
                    <th className="px-4 py-3">ID</th>
                    <th className="px-4 py-3">Course</th>
                    <th className="px-4 py-3">Title</th>
                    <th className="px-4 py-3">Difficulty</th>
                  </tr>
                </thead>
                <tbody>
                  {COURSE_GEMS.map((gem) => (
                    <tr
                      key={gem.id}
                      onClick={() => setSelectedGem(gem)}
                      className={cn(
                        "border-b transition-colors cursor-pointer",
                        selectedGem?.id === gem.id ? "bg-primary/10 hover:bg-primary/20" : "hover:bg-muted/50"
                      )}
                    >
                      <td className="px-4 py-3 font-mono text-muted-foreground">{gem.id}</td>
                      <td className="px-4 py-3">{gem.category}</td>
                      <td className="px-4 py-3 font-medium">{gem.title}</td>
                      <td className="px-4 py-3">
                        <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                          <div 
                            className={cn("h-full", gem.difficulty > 7 ? "bg-rose-500" : gem.difficulty > 5 ? "bg-amber-500" : "bg-emerald-500")}
                            style={{ width: `${(gem.difficulty / 10) * 100}%` }}
                          />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Side (Secondary) - Details Panel */}
        <AnimatePresence>
          {selectedGem && (
            <motion.div
              initial={{ opacity: 0, x: 20, width: 0 }}
              animate={{ opacity: 1, x: 0, width: "100%" }}
              exit={{ opacity: 0, x: 20, width: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="xl:w-1/3 h-full bg-card rounded-xl border shadow-lg flex flex-col overflow-hidden sticky top-0"
            >
              <div className="flex items-center justify-between p-4 border-b">
                <h3 className="font-semibold text-lg truncate pr-2">{selectedGem.title}</h3>
                <Button variant="ghost" size="icon" onClick={() => setSelectedGem(null)} className="shrink-0">
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <div className="p-6 overflow-y-auto flex-1 space-y-6">
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Easy Language Explanation</div>
                  <p className="text-foreground leading-relaxed p-4 bg-muted/50 rounded-lg border">
                    {selectedGem.easyExplanation}
                  </p>
                </div>

                <div>
                  <div className="text-xs text-rose-500 uppercase tracking-wider mb-1 font-semibold">Common Pitfall</div>
                  <p className="text-foreground leading-relaxed p-4 bg-rose-500/10 border border-rose-500/20 rounded-lg">
                    {selectedGem.pitfall}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-muted rounded-lg border">
                    <div className="text-xs text-muted-foreground">Hours to Master</div>
                    <div className="text-lg font-bold mt-1">{selectedGem.hoursToMaster} hrs</div>
                  </div>
                  <div className="p-3 bg-muted rounded-lg border">
                    <div className="text-xs text-muted-foreground">Industry Relevance</div>
                    <div className="text-lg font-bold mt-1 text-emerald-500">{selectedGem.industryRelevance}%</div>
                  </div>
                </div>

                <Button className="w-full">Add to Study Plan</Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

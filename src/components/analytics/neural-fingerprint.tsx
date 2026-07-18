"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { PremiumCard } from "@/components/ui/premium-card";
import { BrainCircuit } from "lucide-react";
import { motion } from "framer-motion";

const ReactECharts = dynamic(() => import("echarts-for-react"), { ssr: false });

export function NeuralFingerprint() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const option = {
    backgroundColor: "transparent",
    color: ["#0ea5e9"],
    tooltip: { 
      trigger: "item",
      backgroundColor: "rgba(15, 23, 42, 0.9)",
      borderColor: "rgba(14, 165, 233, 0.3)",
      textStyle: { color: "#fff" },
      className: "backdrop-blur-md rounded-xl"
    },
    radar: {
      indicator: [
        { name: "Visual\nLearning", max: 100 },
        { name: "Diagram\nRetention", max: 100 },
        { name: "Morning\nFocus", max: 100 },
        { name: "Stress\nResilience", max: 100 },
        { name: "Kinesthetic", max: 100 },
        { name: "Textual\nLearning", max: 100 },
        { name: "Formula\nRetention", max: 100 },
        { name: "Night\nFocus", max: 100 },
      ],
      shape: "circle",
      splitNumber: 5,
      axisName: {
        color: "rgba(255, 255, 255, 0.8)",
        fontFamily: "Inter, sans-serif",
        fontSize: 11,
        lineHeight: 14,
      },
      splitLine: {
        lineStyle: {
          color: [
            "rgba(14, 165, 233, 0.1)",
            "rgba(14, 165, 233, 0.2)",
            "rgba(14, 165, 233, 0.3)",
            "rgba(14, 165, 233, 0.4)",
            "rgba(14, 165, 233, 0.5)",
            "rgba(14, 165, 233, 0.6)",
          ].reverse(),
        },
      },
      splitArea: {
        show: false,
      },
      axisLine: {
        lineStyle: {
          color: "rgba(14, 165, 233, 0.2)",
        },
      },
    },
    series: [
      {
        name: "Cognitive Profile",
        type: "radar",
        data: [
          {
            value: [90, 85, 30, 75, 60, 40, 50, 95],
            name: "Neural Fingerprint",
            symbol: "circle",
            symbolSize: 6,
            itemStyle: {
              color: "#0ea5e9",
              borderColor: "#fff",
              borderWidth: 1.5,
              shadowColor: "rgba(14, 165, 233, 0.8)",
              shadowBlur: 10,
            },
            lineStyle: {
              width: 2.5,
              color: "#0ea5e9",
              shadowColor: "rgba(14, 165, 233, 0.8)",
              shadowBlur: 15,
            },
            areaStyle: {
              color: "rgba(14, 165, 233, 0.15)",
            },
          },
        ],
      },
    ],
  };

  const skeleton = (
    <div className="h-full w-full animate-pulse rounded-full bg-sky-950/20" />
  );

  return (
    <PremiumCard className="relative overflow-hidden group border-sky-900/40 bg-gradient-to-br from-slate-950 to-slate-900">
      {/* Dynamic Background Glow */}
      <div className="absolute inset-0 bg-sky-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
      <div className="absolute -top-24 -right-24 h-48 w-48 rounded-full bg-sky-500/10 blur-[64px]" />
      <div className="absolute -bottom-24 -left-24 h-48 w-48 rounded-full bg-indigo-500/10 blur-[64px]" />
      
      <div className="relative z-10 flex flex-col gap-2 p-1">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-sky-500/10 p-2 text-sky-400">
            <BrainCircuit className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white tracking-tight">Neural Fingerprint</h2>
            <p className="text-xs text-slate-400">Your evolving cognitive profile</p>
          </div>
        </div>
        
        <div className="mt-4 flex flex-col items-center justify-center">
          <div className="relative h-[320px] w-[110%] -ml-[5%]">
            {mounted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="h-full w-full"
              >
                <ReactECharts 
                  option={option} 
                  style={{ height: "100%", width: "100%" }} 
                />
              </motion.div>
            ) : (
              <div className="flex h-full items-center justify-center p-8">
                {skeleton}
              </div>
            )}
          </div>
          
          <div className="mt-2 flex w-full flex-wrap justify-between gap-2 border-t border-slate-800/50 pt-4 px-2">
             <div className="flex flex-col">
                <span className="text-[10px] font-medium text-slate-500 uppercase tracking-wider">Learning Style</span>
                <span className="text-xs font-semibold text-slate-200">Visual Dominant</span>
             </div>
             <div className="flex flex-col">
                <span className="text-[10px] font-medium text-slate-500 uppercase tracking-wider">Peak Hours</span>
                <span className="text-xs font-semibold text-slate-200">22:00 - 02:00</span>
             </div>
             <div className="flex flex-col">
                <span className="text-[10px] font-medium text-slate-500 uppercase tracking-wider">Burnout Risk</span>
                <span className="text-xs font-semibold text-emerald-400">Low (Current)</span>
             </div>
          </div>
        </div>
      </div>
    </PremiumCard>
  );
}

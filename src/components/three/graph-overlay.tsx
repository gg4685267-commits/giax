"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GraphNode } from "@/lib/academic/graph-utils";
import { X, Filter, History, Clock, BookOpen, AlertTriangle } from "lucide-react";

export function GraphOverlay({
  filterMode,
  setFilterMode,
  timeIndex,
  setTimeIndex,
  selectedNode,
  onCloseNode,
}: {
  filterMode: string;
  setFilterMode: (m: string) => void;
  timeIndex: number;
  setTimeIndex: (t: number) => void;
  selectedNode: GraphNode | null;
  onCloseNode: () => void;
}) {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between overflow-hidden p-6">
      
      {/* Top Header & Filters */}
      <div className="flex w-full items-start justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight text-white drop-shadow-md">
            Knowledge Graph
          </h1>
          <p className="text-sm font-medium text-slate-300 drop-shadow">
            10,000+ Concepts Mapped
          </p>
        </div>

        <div className="pointer-events-auto flex items-center gap-2 rounded-xl border border-white/10 bg-black/40 p-1.5 backdrop-blur-md">
          <Filter className="ml-2 mr-1 h-4 w-4 text-slate-400" />
          <select
            value={filterMode}
            onChange={(e) => setFilterMode(e.target.value)}
            className="bg-transparent pl-1 pr-6 text-sm font-medium text-white outline-none focus:ring-0 [&>option]:bg-slate-900"
          >
            <option value="all">Show All Knowledge</option>
            <option value="weak">Show Weak Spots</option>
            <option value="exam">Show Exam Relevant</option>
          </select>
        </div>
      </div>

      {/* Selected Node Details Panel */}
      <AnimatePresence>
        {selectedNode && (
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 50, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="pointer-events-auto absolute right-6 top-24 w-80 overflow-hidden rounded-2xl border border-white/10 bg-black/70 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-start justify-between border-b border-white/10 p-4">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-teal-400">
                  {selectedNode.group} {selectedNode.level > 0 ? " > " + ["Subject", "Unit", "Topic", "Note"][selectedNode.level] : ""}
                </div>
                <h2 className="mt-1 text-xl font-bold leading-tight text-white">
                  {selectedNode.name}
                </h2>
              </div>
              <button
                onClick={onCloseNode}
                className="rounded-full p-1.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            
            <div className="flex flex-col gap-4 p-4">
              <div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">Current Mastery</span>
                  <span className="font-bold text-emerald-400">{selectedNode.mastery}%</span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                  <motion.div 
                    className="h-full bg-emerald-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${selectedNode.mastery}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1 rounded-xl bg-white/5 p-3">
                  <BookOpen className="h-4 w-4 text-sky-400" />
                  <span className="text-xs text-slate-400">Flashcards</span>
                  <span className="text-sm font-semibold text-white">14 Reviews</span>
                </div>
                <div className="flex flex-col gap-1 rounded-xl bg-white/5 p-3">
                  <AlertTriangle className="h-4 w-4 text-amber-400" />
                  <span className="text-xs text-slate-400">Mistakes</span>
                  <span className="text-sm font-semibold text-white">3 Recently</span>
                </div>
              </div>
              
              <button className="mt-2 w-full rounded-xl bg-teal-500/20 py-2.5 text-sm font-semibold text-teal-300 transition-colors hover:bg-teal-500/30">
                Review Concept
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Time Travel Scrubber */}
      <div className="pointer-events-auto mx-auto mb-4 w-full max-w-2xl rounded-2xl border border-white/10 bg-black/60 p-4 shadow-xl backdrop-blur-xl">
        <div className="mb-3 flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 font-medium text-teal-400">
            <History className="h-4 w-4" />
            <span>Time Travel</span>
          </div>
          <div className="flex items-center gap-1.5 font-semibold text-slate-200">
            <Clock className="h-4 w-4 text-slate-400" />
            {timeIndex === 11 ? "Present Day" : `${11 - timeIndex} Weeks Ago`}
          </div>
        </div>
        
        <input
          type="range"
          min="0"
          max="11"
          step="1"
          value={timeIndex}
          onChange={(e) => setTimeIndex(parseInt(e.target.value))}
          className="h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-800 outline-none [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-teal-500 [&::-webkit-slider-thumb]:shadow-[0_0_15px_rgba(20,184,166,0.6)]"
        />
        <div className="mt-2 flex justify-between text-[10px] uppercase tracking-widest text-slate-500">
          <span>Past</span>
          <span>Present</span>
        </div>
      </div>
    </div>
  );
}

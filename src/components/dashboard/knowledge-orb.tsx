"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { KnowledgeUniverse } from "@/components/dashboard/knowledge-universe";

function OrbContent({ 
  isHovered, 
  isFocused, 
  isExpanded 
}: { 
  isHovered: boolean; 
  isFocused: boolean; 
  isExpanded: boolean;
}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const particleCount = isHovered || isExpanded ? 80 : 40;
  const particleColor = isFocused ? "var(--dash-teal)" : "var(--dash-amber)";
  const glowColor = isFocused ? "#3DDDD0" : "#FFB020";

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Volumetric Fog & Aurora Wash */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden rounded-full mix-blend-screen opacity-60">
        <div className="absolute top-1/4 right-1/4 w-[150%] h-[150%] bg-[radial-gradient(circle,rgba(168,85,247,0.4)_0%,transparent_70%)] blur-3xl -translate-y-1/2 translate-x-1/4" />
        <div 
          className="absolute top-1/2 left-1/2 w-[180%] h-[180%] blur-3xl -translate-x-1/2 -translate-y-1/2 transition-colors duration-1000"
          style={{
            background: `radial-gradient(circle, ${isFocused ? 'rgba(61,221,208,0.15)' : 'rgba(255,176,32,0.1)'} 0%, rgba(61,221,208,0.05) 40%, transparent 70%)`
          }}
        />
      </div>

      <div className="relative z-10 w-full h-full">
        {/* Data Streams (Particles) */}
        {mounted && (
          <motion.div 
            className="absolute inset-[-100px] z-0 pointer-events-none hidden md:block"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.0, duration: 1.0 }}
          >
            {Array.from({ length: particleCount }).map((_, i) => {
              const speedMultiplier = isFocused ? 2 : (isHovered ? 1.5 : 1);
              return (
                <div 
                  key={i}
                  className="data-particle absolute left-1/2 top-1/2 w-1.5 h-1.5 rounded-full transition-colors duration-500"
                  style={{
                    backgroundColor: particleColor,
                    '--angle': `${(i * 360) / particleCount}deg`,
                    '--distance': `${150 + Math.random() * 200}px`,
                    '--delay': `${Math.random() * 5}s`,
                    '--duration': `${(2 + Math.random() * 2) / speedMultiplier}s`,
                  } as any}
                />
              )
            })}
          </motion.div>
        )}

        {/* The Orb Itself */}
        <motion.div 
          className="orb-sphere absolute inset-0 rounded-full z-10 animate-breathe-core"
          animate={{ scale: isHovered || isExpanded ? [1, 1.05, 1] : [1, 1.02, 1] }}
          transition={{ 
            duration: isFocused ? 1.5 : 4, // Heartbeat rhythm if focused
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
        >
          <div className="orb-crystalline-shell absolute inset-0 rounded-full" />
          
          {/* Inner Neurons (SVG) */}
          <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full orb-neurons">
            <defs>
              <filter id="glow">
                <feGaussianBlur stdDeviation={isHovered ? "2.5" : "1.5"} result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>
            <g filter="url(#glow)">
              <path d="M 30 30 Q 45 45, 60 40 T 75 70" fill="none" stroke="#4ECDC4" strokeWidth="0.5" className="synapse" />
              <path d="M 40 70 Q 55 50, 60 40 T 70 25" fill="none" stroke={glowColor} strokeWidth="0.5" className="synapse delay-1 transition-colors duration-500" />
              <path d="M 20 60 Q 40 60, 50 50 T 80 40" fill="none" stroke="#4ECDC4" strokeWidth="0.5" className="synapse delay-2" />
              <path d="M 50 50 Q 55 65, 75 75" fill="none" stroke={glowColor} strokeWidth="0.5" className="synapse delay-3 transition-colors duration-500" />
              
              <circle cx="30" cy="30" r="1.5" fill={glowColor} className="neuron transition-colors duration-500" />
              <circle cx="60" cy="40" r="2" fill="#4ECDC4" className="neuron" />
              <circle cx="75" cy="70" r="1.5" fill={glowColor} className="neuron transition-colors duration-500" />
              <circle cx="40" cy="70" r="1" fill="#4ECDC4" className="neuron" />
              <circle cx="70" cy="25" r="1.5" fill={glowColor} className="neuron transition-colors duration-500" />
              <circle cx="20" cy="60" r="2" fill="#4ECDC4" className="neuron" />
              <circle cx="50" cy="50" r="2.5" fill={glowColor} className="neuron-core transition-colors duration-500" />
              <circle cx="80" cy="40" r="1" fill="#4ECDC4" className="neuron" />
              <circle cx="75" cy="75" r="1.5" fill={glowColor} className="neuron transition-colors duration-500" />
            </g>
          </svg>
        </motion.div>

        {/* Orbital Rings */}
        <motion.div 
          className={cn("absolute inset-0 z-20 orb-rings pointer-events-none transition-all duration-500", isHovered ? "brightness-150" : "")}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1.0 }}
        >
          {/* Ring 1 (15deg) */}
          <div className="orb-ring ring-1 dash-orbit" style={{ transform: "rotateX(75deg) rotateY(15deg)", animationDuration: isHovered ? "15s" : "30s" }}>
            <div className="ring-path" />
            <div className="glyph glyph-1">∫</div>
            <div className="glyph glyph-2">∑</div>
            <div className="glyph glyph-3">∂</div>
            <div className="glyph glyph-4">∞</div>
          </div>
          
          {/* Ring 2 (-20deg) */}
          <div className="orb-ring ring-2 dash-orbit" style={{ transform: "rotateX(65deg) rotateY(-20deg)", animationDirection: "reverse", animationDuration: isHovered ? "25s" : "50s" }}>
            <div className="ring-path" />
            <div className="glyph glyph-5">Ω</div>
            <div className="glyph glyph-6">λ</div>
            <div className="glyph glyph-7">Δ</div>
            <div className="glyph glyph-8">π</div>
          </div>

          {/* Ring 3 (45deg) */}
          <div className="orb-ring ring-3 dash-orbit hidden md:block" style={{ transform: "rotateX(80deg) rotateY(45deg)", animationDuration: isHovered ? "17.5s" : "35s" }}>
            <div className="ring-path" />
            <div className="glyph glyph-9">μ</div>
            <div className="glyph glyph-10">θ</div>
            <div className="glyph glyph-11">Φ</div>
          </div>
        </motion.div>

        {/* Pedestal (Hide in expanded state) */}
        {!isExpanded && (
          <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-[120%] h-24 z-0 pointer-events-none">
            <svg viewBox="0 0 200 60" className="w-full h-full opacity-80">
              <defs>
                <linearGradient id="pedestalBase" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0A0A0F" stopOpacity="0" />
                  <stop offset="50%" stopColor="#12121A" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#050508" stopOpacity="1" />
                </linearGradient>
                <radialGradient id="pedestalGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#F5A623" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#F5A623" stopOpacity="0" />
                </radialGradient>
              </defs>
              <ellipse cx="100" cy="30" rx="80" ry="15" fill="url(#pedestalBase)" stroke="#1A1A24" strokeWidth="0.5" />
              <ellipse cx="100" cy="30" rx="70" ry="12" fill="none" stroke="#F5A623" strokeWidth="1.5" opacity="0.6" filter="blur(1px)" />
              <ellipse cx="100" cy="30" rx="70" ry="12" fill="none" stroke="#F5A623" strokeWidth="0.5" opacity="0.9" />
              <ellipse cx="100" cy="30" rx="40" ry="6" fill="url(#pedestalGlow)" />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}

export default function KnowledgeOrb({ isFocused = false }: { isFocused?: boolean }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <>
      <div 
        className={cn(
          "relative flex items-center justify-center w-full h-full min-h-[300px] md:min-h-[400px] transition-all",
          "cursor-[url('/icons/explore.svg'),_pointer]"
        )} 
        aria-hidden="true"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => setIsExpanded(true)}
      >
        <motion.div layoutId="knowledge-orb-core" className="w-[200px] h-[200px] md:w-[300px] md:h-[300px] lg:w-[400px] lg:h-[400px]">
          <OrbContent isHovered={isHovered} isFocused={isFocused} isExpanded={false} />
        </motion.div>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-auto">
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/40 backdrop-blur-[20px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.87, 0, 0.13, 1] }}
              onClick={() => setIsExpanded(false)}
            />

            {/* Expanded Modal Content */}
            <motion.div 
              layoutId="knowledge-orb-core" 
              className="relative w-[60vw] h-[60vh] max-w-[800px] max-h-[800px] min-w-[300px] min-h-[300px] flex items-center justify-center"
              transition={{ duration: 0.6, ease: [0.87, 0, 0.13, 1] }} /* ease-dramatic */
            >
              <OrbContent isHovered={true} isFocused={isFocused} isExpanded={true} />
              
              {/* Overlay Content for 3D Knowledge Universe */}
              <motion.div 
                className="absolute inset-0 flex flex-col items-center justify-center z-30 pointer-events-none"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                <div className="w-full h-full relative pointer-events-auto">
                  <KnowledgeUniverse />
                  
                  <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center z-10">
                    <button 
                      className="dash-btn px-6 py-2 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 hover:bg-white/20 text-white font-medium transition-colors shadow-2xl"
                      onClick={() => setIsExpanded(false)}
                    >
                      Return to Dashboard
                    </button>
                  </div>
                </div>
              </motion.div>

              <button 
                className="absolute top-0 right-0 p-3 text-white/50 hover:text-white transition-colors z-40 bg-black/20 rounded-full hover:bg-black/40"
                onClick={() => setIsExpanded(false)}
              >
                <X className="w-6 h-6" />
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Trophy } from "lucide-react";

export function AchievementModal({
  isOpen,
  onClose,
  title = "Achievement Unlocked!",
  description = "You've reached a new milestone.",
}: {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
}) {
  const [particles, setParticles] = useState<{ id: number; color: string; angle: number; velocity: number }[]>([]);

  useEffect(() => {
    if (isOpen) {
      // Generate burst particles
      const newParticles = Array.from({ length: 30 }).map((_, i) => ({
        id: i,
        color: Math.random() > 0.5 ? "var(--dash-amber)" : "var(--dash-teal)",
        angle: Math.random() * Math.PI * 2,
        velocity: 50 + Math.random() * 100,
      }));
      setParticles(newParticles);
      
      // Optional sound chime could be triggered here
      // const audio = new Audio('/chime.mp3'); audio.play();
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center pointer-events-auto">
          {/* Backdrop dims 30% */}
          <motion.div
            className="absolute inset-0 bg-black/30 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            onClick={onClose}
          />

          {/* Modal Content */}
          <motion.div
            className="relative flex flex-col items-center justify-center p-8 text-center rounded-3xl dash-card max-w-sm w-full mx-4"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }} /* ease-bounce */
          >
            {/* Confetti Particles */}
            <div className="absolute inset-0 pointer-events-none overflow-visible">
              {particles.map((p) => (
                <motion.div
                  key={p.id}
                  className="absolute left-1/2 top-1/2 w-2 h-2 rounded-full"
                  style={{ backgroundColor: p.color, x: "-50%", y: "-50%" }}
                  initial={{ x: "-50%", y: "-50%", scale: 1, opacity: 1 }}
                  animate={{ 
                    x: `calc(-50% + ${Math.cos(p.angle) * p.velocity}px)`, 
                    y: `calc(-50% + ${Math.sin(p.angle) * p.velocity}px)`,
                    scale: 0,
                    opacity: 0 
                  }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                />
              ))}
            </div>

            <div className="w-16 h-16 rounded-full bg-[var(--dash-amber-glow)] flex items-center justify-center mb-4 text-[var(--dash-amber)] shadow-[0_0_30px_rgba(245,166,35,0.4)]">
              <Trophy className="w-8 h-8" />
            </div>
            
            <h2 className="text-xl font-bold text-[var(--dash-text)] mb-2 font-display">{title}</h2>
            <p className="text-[var(--dash-muted)] text-sm mb-6">{description}</p>
            
            <button
              onClick={onClose}
              className="dash-btn w-full py-3 rounded-xl bg-white/[0.05] border border-[var(--dash-border)] font-medium hover:bg-white/10 transition-colors"
            >
              Awesome
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

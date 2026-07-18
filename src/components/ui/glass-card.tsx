import React from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hoverLift?: boolean;
  glowColor?: "amber" | "teal" | "violet" | "none";
}

export function GlassCard({
  children,
  className,
  hoverLift = true,
  glowColor = "none",
  ...props
}: GlassCardProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02]",
        "backdrop-blur-[24px] saturate-[180%]",
        "transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]",
        hoverLift && "hover:-translate-y-1 hover:shadow-xl",
        glowColor === "amber" && "hover:border-[#F5A623]/30 hover:shadow-[#F5A623]/10",
        glowColor === "teal" && "hover:border-[#4ECDC4]/30 hover:shadow-[#4ECDC4]/10",
        glowColor === "violet" && "hover:border-[#9B59B6]/30 hover:shadow-[#9B59B6]/10",
        className
      )}
      {...props}
    >
      <div className="relative z-10">{children}</div>
      {glowColor !== "none" && (
        <div 
          className={cn(
            "absolute -inset-px z-0 opacity-0 transition-opacity duration-300",
            "group-hover:opacity-100",
            glowColor === "amber" && "bg-gradient-to-br from-[#F5A623]/10 to-transparent",
            glowColor === "teal" && "bg-gradient-to-br from-[#4ECDC4]/10 to-transparent",
            glowColor === "violet" && "bg-gradient-to-br from-[#9B59B6]/10 to-transparent"
          )}
        />
      )}
    </div>
  );
}

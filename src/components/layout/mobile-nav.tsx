"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, BookOpen, BrainCircuit, GraduationCap, Target, Briefcase, FileText, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { name: "Academic OS", href: "/academic", icon: BookOpen },
  { name: "Readiness", href: "/academic/intelligence", icon: BrainCircuit },
  { name: "Exam Success", href: "/academic/exam-prep", icon: GraduationCap },
  { name: "Study Log", href: "/academic/study-log", icon: Target },
];

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="md:hidden">
      <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Menu">
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </Button>

      {isOpen && (
        <div className="fixed inset-0 top-16 z-50 bg-background supports-[backdrop-filter]:bg-background border-t border-border animate-in-slide">
          <nav className="flex flex-col p-6 gap-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link 
                  key={item.href} 
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center justify-between p-4 rounded-xl transition-colors ${
                    isActive ? "bg-primary/10 text-primary font-bold" : "hover:bg-secondary text-muted-foreground"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <item.icon className="w-6 h-6" />
                    <span className="text-lg">{item.name}</span>
                  </div>
                  {isActive && <ChevronRight className="w-5 h-5" />}
                </Link>
              );
            })}
          </nav>
          
          <div className="absolute bottom-10 left-0 w-full px-6">
            <PremiumMobileBanner />
          </div>
        </div>
      )}
    </div>
  );
}

function PremiumMobileBanner() {
  return (
    <div className="p-4 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-primary/20 text-center">
      <h3 className="font-bold text-primary mb-1">GIAx OMEGA ∞</h3>
      <p className="text-xs text-muted-foreground mb-3">Enterprise Student Experience</p>
      <Button size="sm" className="w-full text-xs" variant="outline">View Documentation</Button>
    </div>
  );
}

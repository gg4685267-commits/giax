"use client";

import React, { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { BrainCircuit, Briefcase, GraduationCap } from "lucide-react";
import { CacheDB } from "@/lib/idb-cache";

const steps = [
  {
    title: "Welcome to GIAx Student OS",
    description: "Your personalized intelligence engine for navigating your computer science degree and securing your dream job.",
    icon: <GraduationCap className="w-12 h-12 text-primary" />,
  },
  {
    title: "Supercharge Your Resume",
    description: "Use our AI Resume Builder to tailor your resume against any job description and bypass ATS filters with ease.",
    icon: <Briefcase className="w-12 h-12 text-blue-500" />,
  },
  {
    title: "Ace the Interview",
    description: "Practice technical and behavioral questions in a simulated environment. Get instant feedback and actionable advice.",
    icon: <BrainCircuit className="w-12 h-12 text-purple-500" />,
  }
];

export function Onboarding() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    CacheDB.getItem("onboarding_complete").then((complete) => {
      if (!complete) {
        setOpen(true);
      }
    });
  }, []);

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(s => s + 1);
    } else {
      setOpen(false);
      CacheDB.setItem("onboarding_complete", true);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[425px] text-center p-8">
        <div className="flex justify-center mb-6 animate-in-slide">
          <div className="rounded-full bg-secondary/50 p-6 inline-flex">
            {steps[step].icon}
          </div>
        </div>
        <DialogHeader className="space-y-4 mb-8">
          <DialogTitle className="text-2xl font-bold animate-in-fade">{steps[step].title}</DialogTitle>
          <DialogDescription className="text-base text-muted-foreground animate-in-fade" style={{ animationDelay: '100ms' }}>
            {steps[step].description}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="flex-col sm:flex-col gap-3">
          <div className="flex justify-center gap-2 mb-4">
            {steps.map((_, i) => (
              <div 
                key={i} 
                className={`w-2 h-2 rounded-full transition-all duration-300 ${i === step ? 'bg-primary w-4' : 'bg-primary/20'}`}
              />
            ))}
          </div>
          <Button onClick={handleNext} size="lg" className="w-full">
            {step === steps.length - 1 ? "Get Started" : "Continue"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

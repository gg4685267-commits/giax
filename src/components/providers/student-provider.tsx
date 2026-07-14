"use client";

import React, { createContext, useContext, useState, useMemo } from "react";


interface AIContextState {
  recentActivity: string[];
  weakSkills: string[];
  strongSkills: string[];
  activeGoal: string | null;
}

interface StudentIntelligenceContextType {
  state: AIContextState;
  trackActivity: (activity: string) => void;
  setGoal: (goal: string) => void;
}

const defaultState: AIContextState = {
  recentActivity: [],
  weakSkills: ["System Design", "Dynamic Programming"],
  strongSkills: ["React", "TypeScript", "Tailwind"],
  activeGoal: "Prepare for Google SWE Internship",
};

const StudentIntelligenceContext = createContext<StudentIntelligenceContextType | undefined>(undefined);

export function StudentProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AIContextState>(defaultState);

  const contextValue = useMemo(() => {
    return {
      state,
      trackActivity: (activity: string) => {
        setState((prev) => ({
          ...prev,
          recentActivity: [activity, ...prev.recentActivity].slice(0, 10),
        }));
      },
      setGoal: (goal: string) => {
        setState((prev) => ({ ...prev, activeGoal: goal }));
      }
    };
  }, [state]);

  return (
    <StudentIntelligenceContext.Provider value={contextValue}>
      {children}
    </StudentIntelligenceContext.Provider>
  );
}

export function useStudentIntelligence() {
  const context = useContext(StudentIntelligenceContext);
  if (context === undefined) {
    throw new Error("useStudentIntelligence must be used within a StudentProvider");
  }
  return context;
}

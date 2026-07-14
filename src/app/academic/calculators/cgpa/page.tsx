"use client";

import { useState } from "react";
import { PremiumCard } from "@/components/ui/premium-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calculator, Plus, Trash2 } from "lucide-react";

type Semester = {
  id: string;
  sgpa: string;
  credits: string;
};

export default function CGPACalculatorPage() {
  const [semesters, setSemesters] = useState<Semester[]>([
    { id: "1", sgpa: "", credits: "" },
  ]);

  const addSemester = () => {
    setSemesters([...semesters, { id: Date.now().toString(), sgpa: "", credits: "" }]);
  };

  const removeSemester = (id: string) => {
    if (semesters.length > 1) {
      setSemesters(semesters.filter((s) => s.id !== id));
    }
  };

  const updateSemester = (id: string, field: keyof Semester, value: string) => {
    setSemesters(
      semesters.map((s) => (s.id === id ? { ...s, [field]: value } : s))
    );
  };

  let totalCredits = 0;
  let totalGradePoints = 0;

  semesters.forEach((sem) => {
    const sgpa = parseFloat(sem.sgpa);
    const credits = parseFloat(sem.credits);
    if (!isNaN(sgpa) && !isNaN(credits)) {
      totalCredits += credits;
      totalGradePoints += sgpa * credits;
    }
  });

  const cgpa = totalCredits > 0 ? (totalGradePoints / totalCredits).toFixed(2) : "0.00";
  const percentage = totalCredits > 0 ? ((parseFloat(cgpa) * 10) - 7.5).toFixed(2) : "0.00";

  return (
    <div className="space-y-6 max-w-3xl mx-auto p-6 animate-in-slide">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2 flex items-center gap-2">
          <Calculator className="w-8 h-8 text-primary" /> CGPA Calculator
        </h1>
        <p className="text-muted-foreground">
          Calculate your overall Cumulative Grade Point Average and equivalent percentage.
        </p>
      </div>

      <PremiumCard className="p-6">
        <div className="grid grid-cols-12 gap-4 mb-4 text-sm font-semibold text-muted-foreground">
          <div className="col-span-5">Semester SGPA</div>
          <div className="col-span-5">Total Credits</div>
          <div className="col-span-2 text-right">Action</div>
        </div>

        <div className="space-y-4">
          {semesters.map((sem, index) => (
            <div key={sem.id} className="grid grid-cols-12 gap-4 items-center">
              <div className="col-span-5">
                <Input
                  type="number"
                  step="0.01"
                  placeholder="e.g. 8.5"
                  value={sem.sgpa}
                  onChange={(e) => updateSemester(sem.id, "sgpa", e.target.value)}
                />
              </div>
              <div className="col-span-5">
                <Input
                  type="number"
                  step="0.5"
                  placeholder="e.g. 22"
                  value={sem.credits}
                  onChange={(e) => updateSemester(sem.id, "credits", e.target.value)}
                />
              </div>
              <div className="col-span-2 text-right">
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                  onClick={() => removeSemester(sem.id)}
                  disabled={semesters.length === 1}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        <Button variant="outline" className="w-full mt-6 gap-2 border-dashed" onClick={addSemester}>
          <Plus className="w-4 h-4" /> Add Semester
        </Button>
      </PremiumCard>

      <div className="grid grid-cols-2 gap-6">
        <PremiumCard className="flex flex-col items-center justify-center p-8 text-center bg-primary text-primary-foreground border-none">
          <p className="text-primary-foreground/80 font-medium mb-2">Estimated CGPA</p>
          <h2 className="text-5xl font-bold">{cgpa}</h2>
        </PremiumCard>
        
        <PremiumCard className="flex flex-col items-center justify-center p-8 text-center bg-secondary">
          <p className="text-muted-foreground font-medium mb-2">Equivalent Percentage</p>
          <h2 className="text-5xl font-bold">{percentage}%</h2>
        </PremiumCard>
      </div>
    </div>
  );
}

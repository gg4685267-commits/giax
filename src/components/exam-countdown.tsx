"use client";

import { useEffect, useState } from "react";
import { PremiumCard } from "@/components/ui/premium-card";
import { Clock, Calendar } from "lucide-react";

export function ExamCountdown() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0 });

  useEffect(() => {
    // Mock exam date: Next month
    const examDate = new Date();
    examDate.setMonth(examDate.getMonth() + 1);
    examDate.setDate(15);
    examDate.setHours(9, 0, 0, 0);

    const updateTimer = () => {
      const now = new Date();
      const difference = examDate.getTime() - now.getTime();
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
        });
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <PremiumCard className="flex items-center justify-between p-6 bg-primary text-primary-foreground border-none">
      <div>
        <h3 className="font-bold flex items-center gap-2 mb-1"><Calendar className="w-5 h-5"/> Final Semester Exams</h3>
        <p className="text-sm text-primary-foreground/80 flex items-center gap-1"><Clock className="w-4 h-4"/> B.Tech CS - Sem 6</p>
      </div>
      <div className="flex gap-4 text-center">
        <div className="flex flex-col items-center">
          <span className="text-3xl font-bold">{timeLeft.days}</span>
          <span className="text-xs uppercase tracking-wider text-primary-foreground/70">Days</span>
        </div>
        <div className="text-3xl font-bold text-primary-foreground/50">:</div>
        <div className="flex flex-col items-center">
          <span className="text-3xl font-bold">{timeLeft.hours}</span>
          <span className="text-xs uppercase tracking-wider text-primary-foreground/70">Hours</span>
        </div>
        <div className="text-3xl font-bold text-primary-foreground/50">:</div>
        <div className="flex flex-col items-center">
          <span className="text-3xl font-bold">{timeLeft.minutes}</span>
          <span className="text-xs uppercase tracking-wider text-primary-foreground/70">Mins</span>
        </div>
      </div>
    </PremiumCard>
  );
}

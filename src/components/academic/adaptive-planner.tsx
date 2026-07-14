"use client";

import React from "react";
import { PremiumCard } from "@/components/ui/premium-card";
import { Button } from "@/components/ui/button";
import { StudyMission } from "@/lib/academic/exam-engine";
import { Calendar, Clock, BookOpen, AlertTriangle, ArrowRight } from "lucide-react";
import Link from "next/link";

export function AdaptivePlanner({ missions }: { missions: StudyMission[] }) {
  if (!missions || missions.length === 0) {
    return (
      <PremiumCard className="flex flex-col items-center justify-center p-12 text-center">
        <div className="w-16 h-16 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mb-4">
          <Calendar className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-bold mb-2">You're All Caught Up!</h3>
        <p className="text-muted-foreground">You have mastered all topics. Relax or take a mock exam.</p>
      </PremiumCard>
    );
  }

  const todayMission = missions[0];
  const upcomingMissions = missions.slice(1);

  return (
    <div className="space-y-8">
      {/* Today's Mission */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-primary">
          <ZapIcon className="w-5 h-5" />
          <h2 className="text-xl font-bold uppercase tracking-wider">Today's Mission</h2>
        </div>
        
        <PremiumCard gradient className="border-primary/30 shadow-primary/5">
          <div className="flex justify-between items-start mb-6 border-b border-border/50 pb-4">
            <div>
              <h3 className="text-2xl font-bold">{todayMission.date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</h3>
              <p className="text-muted-foreground flex items-center gap-2 mt-1">
                <Clock className="w-4 h-4" /> Est. {todayMission.totalMinutes} minutes
              </p>
            </div>
            <div className="bg-primary/20 text-primary px-4 py-2 rounded-lg font-bold text-lg">
              {todayMission.topics.length} Topics
            </div>
          </div>

          <div className="space-y-3">
            {todayMission.topics.map((topic) => (
              <div key={topic.id} className="flex items-center justify-between p-4 bg-background/50 rounded-lg border border-border/50 hover:border-primary/50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-secondary rounded text-muted-foreground">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">{topic.title}</h4>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {topic.estMinutes}m</span>
                      {topic.difficulty && <span className="flex items-center gap-1"><AlertTriangle className="w-3 h-3 text-orange-500" /> Lvl {topic.difficulty}</span>}
                    </div>
                  </div>
                </div>
                <Link href={`/academic/topic/${topic.id}`}>
                  <Button variant="default" size="sm" className="gap-2">
                    Study <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </PremiumCard>
      </div>

      {/* Upcoming Missions */}
      {upcomingMissions.length > 0 && (
        <div className="space-y-4 animate-in-fade">
          <h2 className="text-xl font-bold text-muted-foreground">Upcoming Schedule</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {upcomingMissions.map((mission, idx) => (
              <PremiumCard key={idx} className="p-5 hover:border-border/80 transition-colors">
                <div className="flex justify-between items-center mb-3">
                  <h4 className="font-bold">{mission.date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</h4>
                  <span className="text-xs text-muted-foreground flex items-center gap-1"><Clock className="w-3 h-3" /> {mission.totalMinutes}m</span>
                </div>
                <ul className="space-y-2">
                  {mission.topics.slice(0, 3).map(t => (
                    <li key={t.id} className="text-sm truncate text-muted-foreground flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary/50" />
                      {t.title}
                    </li>
                  ))}
                  {mission.topics.length > 3 && (
                    <li className="text-xs text-muted-foreground italic pl-3">
                      + {mission.topics.length - 3} more
                    </li>
                  )}
                </ul>
              </PremiumCard>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function ZapIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );
}

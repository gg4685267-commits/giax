import { PremiumCard } from "@/components/ui/premium-card";
import { Award, Trophy, Star, Target, Zap, Clock } from "lucide-react";

export default function AchievementsPage() {
  const achievements = [
    { id: 1, title: "First Blood", desc: "Complete your first unit.", icon: Target, unlocked: true, date: "2026-06-01" },
    { id: 2, title: "Study Streak", desc: "Study for 7 consecutive days.", icon: Zap, unlocked: true, date: "2026-06-15" },
    { id: 3, title: "Night Owl", desc: "Complete a study session after midnight.", icon: Clock, unlocked: true, date: "2026-06-20" },
    { id: 4, title: "Perfect Score", desc: "Get 100% on a mock quiz.", icon: Star, unlocked: false, date: null },
    { id: 5, title: "Subject Master", desc: "Complete all units in a subject.", icon: Trophy, unlocked: false, date: null },
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto p-6 animate-in-slide h-full">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-16 h-16 bg-amber-500/10 rounded-full flex items-center justify-center">
          <Award className="w-8 h-8 text-amber-500" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Milestones & Achievements</h1>
          <p className="text-muted-foreground">Track your progress and unlock rewards as you learn.</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {achievements.map((a) => (
          <PremiumCard key={a.id} className={`flex flex-col gap-3 p-5 transition-all ${a.unlocked ? 'border-amber-500/30 bg-amber-500/5' : 'opacity-60 grayscale'}`}>
            <div className="flex items-start justify-between">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${a.unlocked ? 'bg-amber-500/20 text-amber-600' : 'bg-secondary text-muted-foreground'}`}>
                <a.icon className="w-5 h-5" />
              </div>
              {a.unlocked && <span className="text-xs font-medium text-amber-600/80">{a.date}</span>}
            </div>
            <div>
              <h3 className="font-bold text-lg">{a.title}</h3>
              <p className="text-sm text-muted-foreground">{a.desc}</p>
            </div>
          </PremiumCard>
        ))}
      </div>
    </div>
  );
}

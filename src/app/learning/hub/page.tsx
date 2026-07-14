import { PremiumCard } from "@/components/ui/premium-card";
import { Button } from "@/components/ui/button";
import { BookOpen, Calendar, TrendingUp, Search, BrainCircuit, Activity, Clock, FileText } from "lucide-react";
import Link from "next/link";
import { getAllSubjectIds } from "@/lib/academic/data";

export default function LearningHubPage() {
  const subjects = getAllSubjectIds(); // We'd get actual enrolled subjects from DB ideally

  return (
    <div className="space-y-8 p-6 max-w-6xl mx-auto h-full overflow-y-auto animate-in-slide">
      <div>
        <h1 className="text-4xl font-bold tracking-tight mb-2">Learning Hub</h1>
        <p className="text-muted-foreground text-lg">
          Your centralized command center for academic mastery, revision, and resources.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <PremiumCard className="col-span-2 space-y-4">
          <div className="flex items-center justify-between">
             <h2 className="text-2xl font-bold flex items-center gap-2"><BookOpen className="w-6 h-6 text-primary"/> Current Subjects</h2>
             <Link href="/academic">
               <Button variant="ghost" size="sm">View Catalog</Button>
             </Link>
          </div>
          <div className="grid sm:grid-cols-2 gap-4 mt-4">
            {subjects.slice(0, 4).map(sub => (
              <Link href={`/academic/subject/${sub}`} key={sub}>
                <div className="p-4 border rounded-xl hover:border-primary hover:bg-secondary/20 transition-all group">
                  <h3 className="font-semibold text-lg capitalize">{sub.replace("-", " ")}</h3>
                  <div className="flex items-center gap-2 mt-3">
                    <div className="h-2 flex-1 bg-secondary rounded-full overflow-hidden">
                      <div className="h-full bg-primary" style={{ width: `${Math.random() * 100}%` }}></div>
                    </div>
                    <span className="text-xs font-medium">In Progress</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </PremiumCard>

        <PremiumCard className="space-y-4 bg-primary/5 border-primary/20">
          <h2 className="text-2xl font-bold flex items-center gap-2"><BrainCircuit className="w-6 h-6 text-purple-500"/> Study & Revise</h2>
          <div className="space-y-3 pt-2">
            <Link href="/learning/planner" className="block">
              <Button variant="outline" className="w-full justify-start gap-3 h-auto py-3">
                <Calendar className="w-5 h-5 text-blue-500" />
                <div className="text-left">
                  <div className="font-semibold">Study Planner</div>
                  <div className="text-xs text-muted-foreground">Manage your daily schedule</div>
                </div>
              </Button>
            </Link>
            <Link href="/learning/notes" className="block">
              <Button variant="outline" className="w-full justify-start gap-3 h-auto py-3">
                <FileText className="w-5 h-5 text-green-500" />
                <div className="text-left">
                  <div className="font-semibold">AI Notes</div>
                  <div className="text-xs text-muted-foreground">Smart note-taking system</div>
                </div>
              </Button>
            </Link>
            <Link href="/academic/resources/pyq" className="block">
              <Button variant="outline" className="w-full justify-start gap-3 h-auto py-3">
                <Clock className="w-5 h-5 text-orange-500" />
                <div className="text-left">
                  <div className="font-semibold">PYQ Explorer</div>
                  <div className="text-xs text-muted-foreground">Previous year papers</div>
                </div>
              </Button>
            </Link>
          </div>
        </PremiumCard>
      </div>

      <div className="grid md:grid-cols-4 gap-6">
        <PremiumCard className="col-span-2 md:col-span-1 flex flex-col items-center justify-center text-center p-6 gap-2">
          <Activity className="w-10 h-10 text-primary mb-2" />
          <h3 className="font-bold text-lg">Overall Progress</h3>
          <p className="text-3xl font-bold">42%</p>
          <Link href="/analytics" className="text-sm text-primary hover:underline mt-2">View Analytics</Link>
        </PremiumCard>

        <PremiumCard className="col-span-2 md:col-span-3 space-y-4">
          <h2 className="text-2xl font-bold">Recommended Actions</h2>
          <div className="space-y-3">
             <div className="flex items-center justify-between p-3 border rounded-lg bg-card">
               <div className="flex items-center gap-3">
                 <div className="p-2 bg-red-500/10 rounded-full"><TrendingUp className="w-4 h-4 text-red-500"/></div>
                 <div>
                   <p className="font-semibold">Review Weak Topic: Trees</p>
                   <p className="text-xs text-muted-foreground">In Data Structures</p>
                 </div>
               </div>
               <Button size="sm">Start Revision</Button>
             </div>
             <div className="flex items-center justify-between p-3 border rounded-lg bg-card">
               <div className="flex items-center gap-3">
                 <div className="p-2 bg-blue-500/10 rounded-full"><Search className="w-4 h-4 text-blue-500"/></div>
                 <div>
                   <p className="font-semibold">Upcoming Lab: Process Sync</p>
                   <p className="text-xs text-muted-foreground">In Operating Systems</p>
                 </div>
               </div>
               <Link href="/academic/resources/labs"><Button size="sm" variant="secondary">Prepare</Button></Link>
             </div>
          </div>
        </PremiumCard>
      </div>
    </div>
  );
}

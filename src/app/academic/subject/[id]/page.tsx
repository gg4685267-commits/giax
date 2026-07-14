import React from "react";
import { PremiumCard } from "@/components/ui/premium-card";
import { Button } from "@/components/ui/button";
import { ChevronRight, FileText, CheckCircle, Clock } from "lucide-react";
import Link from "next/link";
import { getSubject } from "@/lib/academic/data";

export default async function SubjectPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const subjectId = resolvedParams.id;
  
  const subject = await getSubject(subjectId);

  if (!subject) {
    return (
      <div className="flex items-center justify-center h-full">
        <h1 className="text-2xl font-bold">Subject not found</h1>
      </div>
    );
  }

  return (
    <div className="animate-in-slide space-y-8 p-6 max-w-5xl mx-auto h-full overflow-y-auto">
      <div className="flex flex-col gap-2">
        <div className="text-sm font-medium text-muted-foreground flex items-center gap-2">
          <Link href="/academic" className="hover:text-primary transition-colors">Academic OS</Link>
          <ChevronRight className="w-4 h-4" />
          <span>Semester {subject.semester}</span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight">{subject.name}</h1>
        <p className="text-muted-foreground">{subject.code} • {subject.credits} Credits • {subject.units.length} Units</p>
      </div>

      <div className="grid md:grid-cols-4 gap-6">
        <div className="md:col-span-3 space-y-6">
          {subject.units.map((unit) => (
            <PremiumCard key={unit.id} className="flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-border/50 pb-3">
                <h2 className="text-xl font-bold">Unit {unit.number}: {unit.title}</h2>
                <span className="text-sm font-semibold bg-secondary px-3 py-1 rounded-full text-muted-foreground">
                  Weightage: {unit.weightage}%
                </span>
              </div>
              
              <div className="space-y-4 mt-2">
                {unit.chapters.map((chapter) => (
                  <div key={chapter.id} className="space-y-2">
                    <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">{chapter.title}</h3>
                    <div className="space-y-2">
                      {chapter.topics.map((topic) => (
                        <Link href={`/academic/topic/${topic.id}`} key={topic.id} className="block group">
                          <div className="flex items-center justify-between p-3 rounded-lg bg-background/30 hover:bg-secondary/50 border border-transparent hover:border-border transition-all">
                            <span className="font-medium group-hover:text-primary transition-colors">{topic.title}</span>
                            
                            <span className="flex items-center gap-1 text-xs text-muted-foreground font-semibold bg-secondary px-2 py-1 rounded">
                              Start Learning
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </PremiumCard>
          ))}
        </div>

        <div className="space-y-6">
          <PremiumCard className="space-y-4">
            <h3 className="font-bold text-lg">Exam Prep</h3>
            <Button variant="outline" className="w-full justify-start gap-2">
              <FileText className="w-4 h-4 text-primary" />
              Previous Year Papers
            </Button>
            <Button variant="outline" className="w-full justify-start gap-2">
              <FileText className="w-4 h-4 text-orange-500" />
              Important Derivations
            </Button>
            <Button variant="outline" className="w-full justify-start gap-2">
              <FileText className="w-4 h-4 text-blue-500" />
              Smart Revision Notes
            </Button>
          </PremiumCard>
        </div>
      </div>
    </div>
  );
}

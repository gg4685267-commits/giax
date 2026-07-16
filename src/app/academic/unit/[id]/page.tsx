import React from "react";
import { PremiumCard } from "@/components/ui/premium-card";
import { Button } from "@/components/ui/button";
import { ChevronRight, FileText, CheckCircle, Clock, BookOpen, Video, PlayCircle } from "lucide-react";
import Link from "next/link";
import { getUnitById } from "@/lib/academic/data";

export default async function UnitPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const unitId = resolvedParams.id;
  
  const data = await getUnitById(unitId);

  if (!data) {
    return (
      <div className="flex items-center justify-center h-full">
        <h1 className="text-2xl font-bold">Unit not found</h1>
      </div>
    );
  }

  const { unit, subject } = data;

  return (
    <div className="animate-in-slide space-y-8 p-6 max-w-5xl mx-auto h-full overflow-y-auto">
      <div className="flex flex-col gap-2">
        <div className="text-sm font-medium text-muted-foreground flex items-center gap-2">
          <Link href="/academic" className="hover:text-primary transition-colors">Academic OS</Link>
          <ChevronRight className="w-4 h-4" />
          <Link href={`/academic/subject/${subject.id}`} className="hover:text-primary transition-colors">{subject.name}</Link>
          <ChevronRight className="w-4 h-4" />
          <span>Unit {unit.number}</span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight">{unit.title}</h1>
        <p className="text-muted-foreground">Weightage: {unit.weightage}% • {unit.chapters.length} Chapters</p>
      </div>

      <div className="grid md:grid-cols-4 gap-6">
        <div className="md:col-span-3 space-y-6">
          {unit.chapters.map((chapter) => (
            <PremiumCard key={chapter.id} className="flex flex-col gap-4">
              <h2 className="text-xl font-bold border-b border-border/50 pb-3">{chapter.title}</h2>
              <div className="space-y-3 mt-2">
                {chapter.topics.map((topic) => (
                  <Link href={`/academic/topic/${topic.id}`} key={topic.id} className="block group">
                    <div className="flex items-center justify-between p-4 rounded-lg bg-background hover:bg-secondary/50 border border-transparent hover:border-border transition-all">
                      <div>
                        <span className="font-medium text-lg group-hover:text-primary transition-colors block">{topic.title}</span>
                        <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                           <span className="flex items-center gap-1"><BookOpen className="w-4 h-4"/> Theory</span>
                           <span className="flex items-center gap-1"><Video className="w-4 h-4"/> Resources</span>
                           <span className="flex items-center gap-1"><Clock className="w-4 h-4"/> 45m</span>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" className="group-hover:bg-primary group-hover:text-primary-foreground">
                        <PlayCircle className="w-5 h-5" />
                      </Button>
                    </div>
                  </Link>
                ))}
              </div>
            </PremiumCard>
          ))}
        </div>

        <div className="space-y-6">
          <PremiumCard className="space-y-4">
            <h3 className="font-bold text-lg">Unit Resources</h3>
            <Link href="/academic/study-log" className="w-full block">
              <Button variant="default" className="w-full gap-2">
                <BookOpen className="w-4 h-4" />
                Go to Learning Hub
              </Button>
            </Link>
            <Button variant="outline" className="w-full justify-start gap-2">
              <FileText className="w-4 h-4 text-green-500" />
              Flashcards
            </Button>
            <Button variant="outline" className="w-full justify-start gap-2">
              <FileText className="w-4 h-4 text-purple-500" />
              Practice Quizzes
            </Button>
          </PremiumCard>
        </div>
      </div>
    </div>
  );
}

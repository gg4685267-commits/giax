"use client";

import React, { useState } from "react";
import { PremiumCard } from "@/components/ui/premium-card";
import { Button } from "@/components/ui/button";
import { ChevronRight, BrainCircuit, MessageSquare, Map, GraduationCap, CheckCircle, FileText, AlertCircle } from "lucide-react";
import Link from "next/link";
import { Subject, Topic, Chapter, Unit } from "@/lib/academic/types";

export default function TopicContent({
  topic,
  subject,
  chapter,
  unit,
  pyqs,
  flashcards,
  quizQuestions,
}: {
  topic: Topic;
  subject: Subject;
  chapter: Chapter;
  unit: Unit;
  pyqs: any[];
  flashcards: any[];
  quizQuestions: any[];
}) {
  const [activeTab, setActiveTab] = useState("learn");
  const [currentFlashcard, setCurrentFlashcard] = useState(0);
  const [flashcardFlipped, setFlashcardFlipped] = useState(false);

  const kn = topic.knowledge;

  return (
    <div className="animate-in-slide space-y-6 p-6 max-w-5xl mx-auto h-full flex flex-col">
      <div className="flex flex-col gap-2 shrink-0">
        <div className="text-sm font-medium text-muted-foreground flex items-center gap-2">
          <Link href="/academic" className="hover:text-primary transition-colors">Academic OS</Link>
          <ChevronRight className="w-4 h-4" />
          <Link href={`/academic/subject/${subject.id}`} className="hover:text-primary transition-colors">{subject.name}</Link>
          <ChevronRight className="w-4 h-4" />
          <span>{chapter.title}</span>
        </div>
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold tracking-tight">{topic.title}</h1>
          <Button variant="default" className="bg-green-600 hover:bg-green-700 text-white gap-2">
            <CheckCircle className="w-4 h-4" /> Mark as Mastered
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto shrink-0 pb-2 border-b border-border/50">
        <Button 
          variant={activeTab === "learn" ? "default" : "ghost"} 
          onClick={() => setActiveTab("learn")}
          className="rounded-full px-6"
        >
          <BrainCircuit className="w-4 h-4 mr-2" /> AI Tutor
        </Button>
        
        {kn?.conceptMaps && kn.conceptMaps.length > 0 && (
          <Button 
            variant={activeTab === "map" ? "default" : "ghost"} 
            onClick={() => setActiveTab("map")}
            className="rounded-full px-6"
          >
            <Map className="w-4 h-4 mr-2" /> Concept Map
          </Button>
        )}

        {(flashcards.length > 0 || (kn?.flashcards?.length ?? 0) > 0) && (
          <Button 
            variant={activeTab === "flashcards" ? "default" : "ghost"} 
            onClick={() => setActiveTab("flashcards")}
            className="rounded-full px-6 whitespace-nowrap"
          >
            <MessageSquare className="w-4 h-4 mr-2" /> Flashcards
          </Button>
        )}

        {topic.notes && topic.notes.length > 0 && (
          <Button 
            variant={activeTab === "notes" ? "default" : "ghost"} 
            onClick={() => setActiveTab("notes")}
            className="rounded-full px-6 whitespace-nowrap"
          >
            <FileText className="w-4 h-4 mr-2" /> Smart Notes
          </Button>
        )}

        {pyqs.length > 0 && (
          <Button 
            variant={activeTab === "important" ? "default" : "ghost"} 
            onClick={() => setActiveTab("important")}
            className="rounded-full px-6 whitespace-nowrap"
          >
            <AlertCircle className="w-4 h-4 mr-2" /> High-Yield Qs
          </Button>
        )}

        {quizQuestions.length > 0 && (
          <Button 
            variant={activeTab === "quiz" ? "default" : "ghost"} 
            onClick={() => setActiveTab("quiz")}
            className="rounded-full px-6 whitespace-nowrap"
          >
            <GraduationCap className="w-4 h-4 mr-2" /> Practice Quiz
          </Button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto pb-8">
        {activeTab === "learn" && (
          <div className="space-y-6 animate-in-fade">
            <PremiumCard className="prose prose-invert max-w-none">
              <h3>{topic.title}</h3>
              {kn?.officialSyllabus && (
                <div className="text-sm text-muted-foreground mb-4">Syllabus: {kn.officialSyllabus}</div>
              )}
              
              {kn?.simpleExplanation && (
                <div className="mb-4">
                  <h4>In Simple Terms</h4>
                  <p>{kn.simpleExplanation}</p>
                </div>
              )}

              {kn?.deepExplanation && (
                <div className="mb-4">
                  <h4>Deep Dive</h4>
                  <p>{kn.deepExplanation}</p>
                </div>
              )}

              {kn?.advancedExplanation && (
                <div className="mb-4">
                  <h4>Advanced Nuance</h4>
                  <p>{kn.advancedExplanation}</p>
                </div>
              )}

              {kn?.realWorldExamples && kn.realWorldExamples.length > 0 && (
                <div className="mb-4">
                  <h4>Real World Examples</h4>
                  <ul>
                    {kn.realWorldExamples.map((ex, i) => <li key={i}>{ex}</li>)}
                  </ul>
                </div>
              )}
              
              {kn?.examStrategy && (
                <div className="bg-primary/10 border border-primary/20 p-4 rounded-lg mt-6">
                  <strong>💡 Exam Tip:</strong> {kn.examStrategy}
                </div>
              )}
            </PremiumCard>
          </div>
        )}

        {activeTab === "map" && kn?.conceptMaps && (
          <div className="space-y-4 animate-in-fade">
            {kn.conceptMaps.map((mapItem, idx) => (
              <PremiumCard key={idx} className="p-6">
                <pre className="text-sm font-mono whitespace-pre-wrap">{typeof mapItem === 'string' ? mapItem : JSON.stringify(mapItem, null, 2)}</pre>
              </PremiumCard>
            ))}
          </div>
        )}

        {activeTab === "flashcards" && (
          <div className="flex flex-col items-center justify-center h-full min-h-[400px] animate-in-fade space-y-6">
             {flashcards.length > 0 ? (
               <>
                 <PremiumCard 
                   onClick={() => setFlashcardFlipped(!flashcardFlipped)}
                   className="w-full max-w-md h-64 flex flex-col items-center justify-center text-center cursor-pointer hover:scale-[1.02] transition-transform bg-gradient-to-br from-secondary/50 to-background border-primary/20"
                 >
                   <span className="text-sm font-semibold text-primary mb-4">
                     {flashcardFlipped ? "Answer" : "Question"} (Click to flip)
                   </span>
                   <h3 className="text-xl font-bold px-6">
                     {flashcardFlipped ? flashcards[currentFlashcard].back : flashcards[currentFlashcard].front}
                   </h3>
                 </PremiumCard>
                 <div className="flex items-center gap-4">
                   <Button 
                     variant="outline" 
                     onClick={() => { setFlashcardFlipped(false); setCurrentFlashcard(prev => Math.max(0, prev - 1)); }}
                     disabled={currentFlashcard === 0}
                   >
                     Previous
                   </Button>
                   <span className="text-sm text-muted-foreground">{currentFlashcard + 1} / {flashcards.length}</span>
                   <Button 
                     variant="outline" 
                     onClick={() => { setFlashcardFlipped(false); setCurrentFlashcard(prev => Math.min(flashcards.length - 1, prev + 1)); }}
                     disabled={currentFlashcard === flashcards.length - 1}
                   >
                     Next
                   </Button>
                 </div>
               </>
             ) : (
               <div className="text-muted-foreground">No flashcards available for this topic.</div>
             )}
          </div>
        )}

        {activeTab === "notes" && topic.notes && (
          <div className="space-y-6 animate-in-fade">
            <PremiumCard className="prose prose-invert max-w-none border-blue-500/20 bg-blue-500/5">
              <h3 className="text-blue-500">⚡ Smart Revision Notes</h3>
              <ul>
                {topic.notes.map((note, idx) => (
                  <li key={idx}>{note}</li>
                ))}
              </ul>
              
              {kn?.memoryTricks && kn.memoryTricks.length > 0 && (
                <div className="mt-6 border-t border-border/50 pt-4">
                  <h4 className="text-blue-400">🧠 Memory Tricks</h4>
                  <ul>
                    {kn.memoryTricks.map((trick, idx) => <li key={idx}>{trick}</li>)}
                  </ul>
                </div>
              )}
            </PremiumCard>
          </div>
        )}

        {activeTab === "important" && pyqs.length > 0 && (
          <div className="space-y-6 animate-in-fade">
            <PremiumCard className="prose prose-invert max-w-none border-orange-500/20 bg-orange-500/5">
              <h3 className="text-orange-500">🎯 High-Yield Exam Questions</h3>
              <div className="space-y-4">
                {pyqs.map((pyq, idx) => (
                  <div key={idx} className="p-4 bg-background/50 rounded-lg border border-border/50">
                    <span className="text-xs font-bold text-orange-500 uppercase tracking-wider">
                      PYQ - {pyq.marks} Marks {pyq.years ? `(${pyq.years.join(", ")})` : ""}
                    </span>
                    <p className="font-semibold mt-1">{pyq.question || pyq.q}</p>
                    {pyq.hint && (
                      <p className="text-sm text-muted-foreground mt-2"><strong>Hint:</strong> {pyq.hint}</p>
                    )}
                  </div>
                ))}
              </div>
            </PremiumCard>
          </div>
        )}

        {activeTab === "quiz" && quizQuestions.length > 0 && (
          <PremiumCard className="max-w-2xl mx-auto space-y-6 animate-in-fade">
             {/* A simple rendering of the first question for now */}
            <h3 className="font-bold text-lg">Practice Quiz</h3>
            <p className="text-lg">{quizQuestions[0].question || quizQuestions[0].q}</p>
            <div className="space-y-3">
              {quizQuestions[0].options.map((opt: string, i: number) => (
                <Button key={i} variant="outline" className="w-full justify-start h-auto py-4 font-normal text-left">
                  {opt}
                </Button>
              ))}
            </div>
          </PremiumCard>
        )}
      </div>
    </div>
  );
}

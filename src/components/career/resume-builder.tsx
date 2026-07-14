"use client";

import React, { useState } from "react";
import { PremiumCard } from "@/components/ui/premium-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FileText, Wand2, Briefcase, GraduationCap, CheckCircle } from "lucide-react";
import type { ResumeData } from "@/server/services/career-types";
import { analyzeResumeAction } from "@/server/services/career-actions";

export function ResumeBuilder() {
  const [resumeData, setResumeData] = useState<ResumeData>({
    name: "John Doe",
    email: "john@example.com",
    education: ["B.Tech Computer Science, RTU (2020-2024)"],
    skills: ["React", "Node.js", "TypeScript"],
    experience: ["Intern at Tech Corp (Summer 2023)"],
    projects: ["GIAx - Academic OS (Next.js, Prisma)"]
  });

  const [jobDesc, setJobDesc] = useState("");
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = async () => {
    if (!jobDesc) return;
    setIsAnalyzing(true);
    try {
      const result = await analyzeResumeAction(resumeData, jobDesc);
      setAnalysisResult(result);
    } catch (e) {
      console.error(e);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-6">
          <PremiumCard className="space-y-4">
            <h2 className="text-xl font-bold flex items-center gap-2"><FileText className="w-5 h-5 text-primary" /> Resume Details</h2>
            
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium text-muted-foreground">Full Name</label>
                <Input value={resumeData.name} onChange={e => setResumeData({...resumeData, name: e.target.value})} />
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Skills (comma separated)</label>
                <Input value={resumeData.skills.join(", ")} onChange={e => setResumeData({...resumeData, skills: e.target.value.split(",").map(s => s.trim())})} />
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Recent Project</label>
                <Input value={resumeData.projects[0]} onChange={e => setResumeData({...resumeData, projects: [e.target.value]})} />
              </div>
            </div>
          </PremiumCard>

          <PremiumCard className="space-y-4 border-primary/20">
            <h2 className="text-xl font-bold flex items-center gap-2"><Briefcase className="w-5 h-5 text-blue-500" /> Target Job Description</h2>
            <textarea 
              className="w-full h-32 bg-background/50 border border-border/50 rounded-lg p-3 text-sm focus:ring-primary focus:border-primary"
              placeholder="Paste the job description here..."
              value={jobDesc}
              onChange={e => setJobDesc(e.target.value)}
            />
            <Button className="w-full" onClick={handleAnalyze} disabled={isAnalyzing || !jobDesc}>
              {isAnalyzing ? "Analyzing ATS Match..." : <><Wand2 className="w-4 h-4 mr-2" /> Analyze ATS Match</>}
            </Button>
          </PremiumCard>
        </div>

        <div className="space-y-6 h-full">
          {analysisResult ? (
            <PremiumCard gradient className="h-full space-y-6 animate-in-fade border-green-500/30">
              <div className="text-center">
                <h2 className="text-2xl font-bold mb-2">ATS Match Score</h2>
                <div className="text-6xl font-black text-green-500 mb-2">{analysisResult.score}%</div>
                <p className="text-muted-foreground">Based on your resume and the provided job description.</p>
              </div>

              {analysisResult.missingKeywords.length > 0 && (
                <div className="space-y-2">
                  <h3 className="font-semibold text-red-400">Missing Critical Keywords</h3>
                  <div className="flex flex-wrap gap-2">
                    {analysisResult.missingKeywords.map((kw: string, i: number) => (
                      <span key={i} className="px-3 py-1 bg-red-500/10 text-red-500 rounded-full text-sm font-medium">{kw}</span>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <h3 className="font-semibold text-green-400">AI Suggestions</h3>
                <ul className="space-y-2">
                  {analysisResult.suggestions.map((sug: string, i: number) => (
                    <li key={i} className="flex gap-2 text-sm text-muted-foreground items-start">
                      <CheckCircle className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                      <span>{sug}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </PremiumCard>
          ) : (
             <PremiumCard className="h-full flex flex-col items-center justify-center text-center text-muted-foreground p-12 border-dashed">
                <FileText className="w-12 h-12 mb-4 opacity-50" />
                <p>Paste a job description and click analyze to see how your resume stacks up against ATS systems.</p>
             </PremiumCard>
          )}
        </div>
      </div>
    </div>
  );
}

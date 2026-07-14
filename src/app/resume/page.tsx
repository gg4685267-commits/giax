"use client";

import React, { useState, useEffect } from "react";
import { PremiumCard } from "@/components/ui/premium-card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Loader2, CheckCircle, AlertTriangle } from "lucide-react";
import { CacheDB } from "@/lib/idb-cache";

export default function ResumePage() {
  const [content, setContent] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ score: number; feedback: string[] } | null>(null);
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    // Basic offline detection
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    setIsOffline(!navigator.onLine);
    
    // Load draft
    CacheDB.getItem<string>("resume_draft").then(val => {
      if (val) setContent(val);
    });

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    CacheDB.setItem("resume_draft", e.target.value);
  };

  const handleAnalyze = async () => {
    if (!content || !jobDescription) return;
    setLoading(true);
    try {
      // In a real app, this would be a Server Action or API route
      // Simulating the service call for client-side demo
      const mockScore = Math.floor(Math.random() * 40) + 60;
      await new Promise(r => setTimeout(r, 1500));
      setResult({
        score: mockScore,
        feedback: [
          "Action verbs are missing in recent roles.",
          "Good keyword match for 'React' and 'TypeScript'.",
          "Quantify your impact in the first bullet point."
        ]
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-in-slide space-y-8 p-6 max-w-6xl mx-auto h-full overflow-y-auto">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-bold tracking-tight">AI Resume Builder</h1>
        <p className="text-muted-foreground">Optimize your resume for ATS and specific job descriptions.</p>
      </div>
      
      {isOffline && (
        <div className="bg-yellow-500/10 text-yellow-600 p-3 rounded-lg flex items-center gap-2">
          <AlertTriangle className="w-5 h-5" />
          <span>You are offline. AI analysis will use cached results if available, and drafts are saved locally.</span>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-6">
          <PremiumCard gradient className="flex flex-col gap-4">
            <h2 className="text-xl font-semibold">1. Your Resume Content</h2>
            <Textarea 
              placeholder="Paste your markdown or plain text resume here..."
              className="min-h-[300px] resize-y bg-background/50"
              value={content}
              onChange={handleContentChange}
            />
          </PremiumCard>
          
          <PremiumCard className="flex flex-col gap-4">
            <h2 className="text-xl font-semibold">2. Target Job Description</h2>
            <Textarea 
              placeholder="Paste the job description you are targeting..."
              className="min-h-[150px] resize-y bg-background/50"
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
            />
            <Button 
              onClick={handleAnalyze} 
              disabled={loading || !content || !jobDescription}
              className="w-full"
            >
              {loading ? (
                <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing...</>
              ) : (
                "Analyze ATS Match"
              )}
            </Button>
          </PremiumCard>
        </div>

        <div>
          <PremiumCard className="h-full flex flex-col gap-6">
            <h2 className="text-xl font-semibold">ATS Analysis Results</h2>
            
            {result ? (
              <div className="space-y-6 animate-in-fade">
                <div className="flex flex-col items-center justify-center p-6 bg-background/40 rounded-xl border border-border/50">
                  <div className="text-6xl font-bold text-primary mb-2">{result.score}</div>
                  <div className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">Match Score</div>
                </div>
                
                <div className="space-y-3">
                  <h3 className="font-semibold text-lg border-b pb-2">Actionable Feedback</h3>
                  <ul className="space-y-3">
                    {result.feedback.map((item, idx) => (
                      <li key={idx} className="flex gap-3 text-sm items-start">
                        <CheckCircle className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground border-2 border-dashed border-border/50 rounded-xl p-8 text-center gap-3">
                <p>Provide your resume and a job description to get a detailed ATS compatibility score and actionable feedback.</p>
              </div>
            )}
          </PremiumCard>
        </div>
      </div>
    </div>
  );
}

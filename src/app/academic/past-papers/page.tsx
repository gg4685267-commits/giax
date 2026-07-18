"use client";

import { useState } from "react";
import { UploadZone } from "@/components/academic/upload-zone";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { CheckCircle2, FileSearch, Badge as BadgeIcon } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";

export default function PastPapersPage() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleUpload = async (file: File) => {
    setIsProcessing(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/ingest/past-papers", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        throw new Error("Failed to process past paper");
      }

      const data = await res.json();
      setResult(data.analysis);
      toast.success("Past paper analyzed successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to parse past paper.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="container max-w-5xl py-10 space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Past Paper Analyzer</h1>
        <p className="text-muted-foreground text-lg">
          Upload previous exam papers. Our AI will extract questions, vectorize them, 
          and map them to your syllabus topics to predict upcoming question patterns.
        </p>
      </div>

      {!result ? (
        <UploadZone onUpload={handleUpload} isProcessing={isProcessing} accept=".pdf,.doc,.docx,.png,.jpg" />
      ) : (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
          <Card className="border-primary/20 bg-primary/5">
            <CardHeader className="flex flex-row items-center gap-4 pb-2">
              <CheckCircle2 className="w-8 h-8 text-primary" />
              <div>
                <CardTitle className="text-xl">Analysis Complete: {result.examName} ({result.year})</CardTitle>
                <p className="text-sm text-muted-foreground">Subject: {result.subject}</p>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm">Successfully extracted and vectorized {result.questions.length} questions.</p>
            </CardContent>
          </Card>

          <h3 className="text-xl font-semibold mt-8 mb-4 flex items-center gap-2">
            <FileSearch className="w-6 h-6" /> Extracted Questions mapped to Topics
          </h3>
          
          <div className="grid gap-4">
            {result.questions.map((q: any, i: number) => (
              <Card key={i} className="p-5">
                <div className="flex justify-between items-start gap-4 mb-3">
                  <p className="text-base font-medium">{q.questionText}</p>
                  {q.marks && (
                    <Badge variant="outline" className="whitespace-nowrap">
                      {q.marks} Marks
                    </Badge>
                  )}
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {q.predictedTopics.map((topic: string, j: number) => (
                    <Badge key={j} variant="secondary" className="text-xs flex items-center gap-1">
                      <BadgeIcon className="w-3 h-3" />
                      {topic}
                    </Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

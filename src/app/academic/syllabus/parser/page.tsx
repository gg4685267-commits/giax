"use client";

import { useState } from "react";
import { UploadZone } from "@/components/academic/upload-zone";
import { Card } from "@/components/ui/card";
import { CheckCircle2, ChevronRight, BookOpen, AlertTriangle } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function SyllabusParserPage() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const router = useRouter();

  const handleUpload = async (file: File) => {
    setIsProcessing(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/ingest/syllabus", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        throw new Error("Failed to process syllabus");
      }

      const data = await res.json();
      setResult(data);
      toast.success("Syllabus parsed successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to parse syllabus. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="container max-w-4xl py-10 space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">AI Syllabus Parser</h1>
        <p className="text-muted-foreground text-lg">
          Upload your course syllabus. Our AI will automatically break it down into topics,
          map prerequisite dependencies, and set up your study plan.
        </p>
      </div>

      {!result ? (
        <UploadZone onUpload={handleUpload} isProcessing={isProcessing} />
      ) : (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
          <Card className="p-6 border-green-500/20 bg-green-500/5">
            <div className="flex items-center gap-4">
              <CheckCircle2 className="w-8 h-8 text-green-500" />
              <div>
                <h3 className="text-xl font-semibold text-green-700 dark:text-green-400">
                  Parsing Complete
                </h3>
                <p className="text-green-600/80 dark:text-green-500/80">
                  Found {result.course?.branches?.[0]?.semesters?.[0]?.subjects?.length || 0} subjects
                  and mapped prerequisites.
                </p>
              </div>
            </div>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card className="p-6 hover:border-primary/50 cursor-pointer transition-colors" onClick={() => router.push('/academic/syllabus')}>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <BookOpen className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold">View Syllabus Checklist</h4>
                  <p className="text-sm text-muted-foreground">Track your completion progress</p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>
            </Card>

            <Card className="p-6 hover:border-primary/50 cursor-pointer transition-colors" onClick={() => router.push('/academic/universe')}>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-500/10 rounded-lg">
                  <AlertTriangle className="w-6 h-6 text-blue-500" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold">Explore Prerequisites</h4>
                  <p className="text-sm text-muted-foreground">See how concepts connect</p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}

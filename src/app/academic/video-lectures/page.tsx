"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Video, PlayCircle, ListChecks, FileText } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";

export default function VideoLecturesPage() {
  const [url, setUrl] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleProcess = async () => {
    if (!url) {
      toast.error("Please enter a video URL");
      return;
    }

    setIsProcessing(true);
    try {
      const res = await fetch("/api/ingest/video", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      if (!res.ok) {
        throw new Error("Failed to process video");
      }

      const data = await res.json();
      setResult(data.analysis);
      toast.success("Video summarized successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to summarize video.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="container max-w-5xl py-10 space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Video Lecture Summarizer</h1>
        <p className="text-muted-foreground text-lg">
          Paste a YouTube link to any lecture. Our AI will instantly transcribe it, 
          generate a summary, extract key takeaways, and create ready-to-study flashcards.
        </p>
      </div>

      <Card className="p-6">
        <div className="flex gap-4 items-center">
          <div className="relative flex-1">
            <PlayCircle className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input 
              placeholder="https://youtube.com/watch?v=..." 
              className="pl-10 h-12"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
          </div>
          <Button onClick={handleProcess} disabled={isProcessing} className="h-12 px-8">
            {isProcessing ? "Processing..." : "Summarize Lecture"}
          </Button>
        </div>
      </Card>

      {result && (
        <div className="grid gap-6 md:grid-cols-3 animate-in fade-in slide-in-from-bottom-4">
          <div className="md:col-span-2 space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center gap-4">
                <Video className="w-8 h-8 text-primary" />
                <div>
                  <CardTitle className="text-2xl">{result.videoTitle}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold flex items-center gap-2 mb-2">
                    <FileText className="w-5 h-5" /> Summary
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {result.summary}
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold flex items-center gap-2 mb-3">
                    <ListChecks className="w-5 h-5" /> Key Takeaways
                  </h3>
                  <ul className="space-y-2">
                    {result.keyPoints.map((point: string, i: number) => (
                      <li key={i} className="flex gap-3 text-muted-foreground">
                        <span className="text-primary font-bold">•</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold flex items-center gap-2">
              Generated Flashcards
              <Badge variant="secondary" className="ml-2">{result.flashcards.length}</Badge>
            </h3>
            {result.flashcards.map((fc: any, i: number) => (
              <Card key={i} className="group relative overflow-hidden transition-all hover:shadow-md">
                <div className="p-5 h-32 flex flex-col justify-center bg-card">
                  <p className="font-medium text-center text-sm">{fc.front}</p>
                </div>
                <div className="absolute inset-0 p-5 h-full flex flex-col justify-center bg-primary/10 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-center text-sm font-semibold">{fc.back}</p>
                </div>
              </Card>
            ))}
            <Button variant="outline" className="w-full mt-4">
              Export to Spaced Repetition
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

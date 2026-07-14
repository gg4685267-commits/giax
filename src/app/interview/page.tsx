"use client";

import React, { useState, useEffect, useRef } from "react";
import { PremiumCard } from "@/components/ui/premium-card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Mic, StopCircle, Send, PlayCircle, AlertTriangle } from "lucide-react";
import { CacheDB } from "@/lib/idb-cache";

interface Message {
  role: "system" | "user";
  content: string;
  feedback?: string;
  score?: number;
}

export default function InterviewPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isOffline, setIsOffline] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    setIsOffline(!navigator.onLine);

    CacheDB.getItem<Message[]>("interview_history").then(history => {
      if (history && history.length > 0) {
        setMessages(history);
      } else {
        const initial = [{ role: "system" as const, content: "Hello! I am your AI interviewer. To get started, please tell me what role you are interviewing for today (e.g., Frontend Developer, Data Scientist)." }];
        setMessages(initial);
      }
    });

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
    if (messages.length > 0) {
      CacheDB.setItem("interview_history", messages);
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: Message = { role: "user", content: input };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      // Mocking the service response
      await new Promise(r => setTimeout(r, 1500));
      const aiResponse = "That's a solid answer. You highlighted your problem-solving skills well. Let's move on: Can you describe a time you disagreed with a technical decision made by a senior engineer?";
      
      const updatedMessages = [
        ...newMessages.slice(0, -1),
        { ...userMsg, feedback: "Good structure (STAR method), but quantify your results.", score: 8 },
        { role: "system" as const, content: aiResponse }
      ];
      setMessages(updatedMessages);
    } catch (err) {
      console.error(err);
      setMessages([...newMessages, { role: "system", content: "I'm having trouble connecting right now. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  const handleRecord = () => {
    setIsRecording(!isRecording);
    // Real implementation would use MediaRecorder API
  };

  const handleReset = () => {
    const initial = [{ role: "system" as const, content: "Let's start over. What role are you interviewing for today?" }];
    setMessages(initial);
    CacheDB.setItem("interview_history", initial);
  };

  return (
    <div className="animate-in-slide h-full flex flex-col p-6 max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">AI Mock Interview</h1>
          <p className="text-muted-foreground">Practice behavioral and technical questions in a simulated environment.</p>
        </div>
        <Button variant="outline" onClick={handleReset}>Reset Session</Button>
      </div>

      {isOffline && (
        <div className="bg-yellow-500/10 text-yellow-600 p-3 rounded-lg flex items-center gap-2">
          <AlertTriangle className="w-5 h-5" />
          <span>You are offline. The interview may be paused until connection is restored.</span>
        </div>
      )}

      <PremiumCard className="flex-1 flex flex-col min-h-0">
        <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-6 pr-4 mb-4">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
              <div className={`max-w-[80%] rounded-2xl p-4 ${
                msg.role === 'user' 
                  ? 'bg-primary text-primary-foreground rounded-tr-sm' 
                  : 'bg-secondary text-secondary-foreground rounded-tl-sm'
              }`}>
                {msg.role === 'system' && (
                  <div className="flex items-center gap-2 mb-2 pb-2 border-b border-secondary-foreground/10 text-xs font-semibold uppercase tracking-wider">
                    <PlayCircle className="w-4 h-4" />
                    AI Interviewer
                  </div>
                )}
                <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
              </div>
              
              {msg.feedback && (
                <div className="mt-2 max-w-[80%] bg-blue-500/10 text-blue-700 dark:text-blue-300 p-3 rounded-xl text-sm border border-blue-500/20">
                  <span className="font-semibold block mb-1">Feedback (Score: {msg.score}/10):</span>
                  {msg.feedback}
                </div>
              )}
            </div>
          ))}
          {loading && (
            <div className="flex items-start">
              <div className="bg-secondary rounded-2xl p-4 rounded-tl-sm flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span className="text-sm text-muted-foreground">Analyzing response...</span>
              </div>
            </div>
          )}
        </div>

        <div className="relative border-t border-border/50 pt-4 mt-auto">
          <Textarea 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your answer or use voice input..."
            className="min-h-[100px] resize-none pr-32 bg-background/50"
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
          />
          <div className="absolute bottom-6 right-2 flex items-center gap-2">
            <Button 
              size="icon" 
              variant={isRecording ? "destructive" : "secondary"}
              onClick={handleRecord}
              className="rounded-full"
            >
              {isRecording ? <StopCircle className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </Button>
            <Button 
              size="icon" 
              onClick={handleSend}
              disabled={loading || !input.trim()}
              className="rounded-full"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </PremiumCard>
    </div>
  );
}

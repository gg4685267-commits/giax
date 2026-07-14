"use client";

import { useState } from "react";
import { PremiumCard } from "@/components/ui/premium-card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Sparkles, FileText, Plus, Save, Tag } from "lucide-react";
import { toast } from "sonner";

type Note = {
  id: string;
  title: string;
  content: string;
  tags: string[];
  lastEdited: string;
};

export default function AINotesPage() {
  const [notes, setNotes] = useState<Note[]>([
    {
      id: "1",
      title: "Operating Systems - Process Scheduling",
      content: "Process scheduling is the activity of the process manager that handles the removal of the running process from the CPU and the selection of another process on the basis of a particular strategy...",
      tags: ["OS", "Scheduling"],
      lastEdited: new Date().toLocaleDateString()
    }
  ]);
  
  const [activeNote, setActiveNote] = useState<Note | null>(notes[0]);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleCreateNote = () => {
    const newNote = {
      id: Date.now().toString(),
      title: "Untitled Note",
      content: "",
      tags: [],
      lastEdited: new Date().toLocaleDateString()
    };
    setNotes([newNote, ...notes]);
    setActiveNote(newNote);
  };

  const handleSave = () => {
    if (!activeNote) return;
    setNotes(notes.map(n => n.id === activeNote.id ? activeNote : n));
    toast.success("Note saved successfully!");
  };

  const generateSummary = async () => {
    if (!activeNote?.content) {
      toast.error("Please write some content first!");
      return;
    }
    
    setIsGenerating(true);
    // Simulate AI API call
    setTimeout(() => {
      setActiveNote({
        ...activeNote,
        content: activeNote.content + "\n\n--- AI Summary ---\n" + "This text covers the fundamental concepts of the topic, explaining the core mechanisms and their implications in the broader system architecture."
      });
      setIsGenerating(false);
      toast.success("AI Summary appended!");
    }, 1500);
  };

  return (
    <div className="flex flex-col md:flex-row gap-6 h-full p-6 max-w-7xl mx-auto animate-in-slide">
      <aside className="w-full md:w-80 shrink-0 flex flex-col gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">AI Notes</h1>
          <p className="text-muted-foreground text-sm">Organize and summarize your thoughts with AI.</p>
        </div>
        
        <Button onClick={handleCreateNote} className="w-full gap-2">
          <Plus className="w-4 h-4" /> New Note
        </Button>
        
        <div className="flex-1 overflow-y-auto space-y-2 mt-2">
          {notes.map(note => (
            <div 
              key={note.id} 
              onClick={() => setActiveNote(note)}
              className={`p-3 rounded-lg border cursor-pointer transition-colors ${activeNote?.id === note.id ? "bg-primary/10 border-primary" : "bg-card hover:bg-secondary/50"}`}
            >
              <h3 className="font-semibold text-sm truncate">{note.title}</h3>
              <p className="text-xs text-muted-foreground mt-1 truncate">{note.content || "Empty note"}</p>
              <div className="text-[10px] text-muted-foreground mt-2">{note.lastEdited}</div>
            </div>
          ))}
        </div>
      </aside>

      <main className="flex-1 flex flex-col gap-4">
        {activeNote ? (
          <PremiumCard className="flex-1 flex flex-col p-0 overflow-hidden">
            <div className="border-b p-4 flex items-center justify-between bg-card">
               <Input 
                 value={activeNote.title}
                 onChange={e => setActiveNote({...activeNote, title: e.target.value})}
                 className="text-lg font-bold border-none shadow-none bg-transparent focus-visible:ring-0 px-0 max-w-[50%]"
               />
               <div className="flex gap-2">
                 <Button variant="outline" size="sm" onClick={generateSummary} disabled={isGenerating}>
                   <Sparkles className="w-4 h-4 mr-2 text-purple-500" />
                   {isGenerating ? "Summarizing..." : "AI Summarize"}
                 </Button>
                 <Button size="sm" onClick={handleSave}>
                   <Save className="w-4 h-4 mr-2" />
                   Save
                 </Button>
               </div>
            </div>
            <div className="p-4 bg-muted/30 border-b flex items-center gap-2">
               <Tag className="w-4 h-4 text-muted-foreground" />
               <div className="flex gap-1">
                 {activeNote.tags.length > 0 ? activeNote.tags.map(tag => (
                   <span key={tag} className="text-xs bg-secondary px-2 py-1 rounded-md">{tag}</span>
                 )) : (
                   <span className="text-xs text-muted-foreground">No tags (AI will auto-tag on save)</span>
                 )}
               </div>
            </div>
            <Textarea 
              value={activeNote.content}
              onChange={e => setActiveNote({...activeNote, content: e.target.value})}
              className="flex-1 border-none shadow-none rounded-none focus-visible:ring-0 p-6 resize-none text-base leading-relaxed bg-transparent"
              placeholder="Start typing your notes here..."
            />
          </PremiumCard>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground border border-dashed rounded-xl">
             <FileText className="w-12 h-12 mb-4 opacity-20" />
             <p>Select a note or create a new one</p>
          </div>
        )}
      </main>
    </div>
  );
}

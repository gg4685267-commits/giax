"use client";

import React, { useState, useEffect } from "react";
import { PremiumCard } from "@/components/ui/premium-card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Save, FileText, Search, Tag, AlertTriangle } from "lucide-react";
import { CacheDB } from "@/lib/idb-cache";

interface LocalNote {
  id: string;
  title: string;
  content: string;
  tags: string;
  updatedAt: string;
}

export default function LearningPage() {
  const [notes, setNotes] = useState<LocalNote[]>([]);
  const [activeNote, setActiveNote] = useState<LocalNote | null>(null);
  const [search, setSearch] = useState("");
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    setIsOffline(!navigator.onLine);

    CacheDB.getItem<LocalNote[]>("ai_notes").then(data => {
      if (data && data.length > 0) {
        setNotes(data);
        setActiveNote(data[0]);
      } else {
        const initial = [{
          id: "1",
          title: "System Design Basics",
          content: "# Core Concepts\n\n1. Scalability\n2. Latency vs Throughput\n3. CAP Theorem",
          tags: "architecture, interview",
          updatedAt: new Date().toISOString()
        }];
        setNotes(initial);
        setActiveNote(initial[0]);
      }
    });

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  const handleSave = () => {
    if (!activeNote) return;
    const updated = notes.map(n => n.id === activeNote.id ? { ...activeNote, updatedAt: new Date().toISOString() } : n);
    setNotes(updated);
    CacheDB.setItem("ai_notes", updated);
  };

  const createNote = () => {
    const newNote: LocalNote = {
      id: Date.now().toString(),
      title: "Untitled Note",
      content: "",
      tags: "",
      updatedAt: new Date().toISOString()
    };
    const updated = [newNote, ...notes];
    setNotes(updated);
    setActiveNote(newNote);
    CacheDB.setItem("ai_notes", updated);
  };

  const filteredNotes = notes.filter(n => 
    n.title.toLowerCase().includes(search.toLowerCase()) || 
    n.tags.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="animate-in-slide p-6 h-full flex flex-col gap-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">Learning Hub & AI Notes</h1>
          <p className="text-muted-foreground">Capture your knowledge. Available offline.</p>
        </div>
        <Button onClick={createNote}>
          <FileText className="w-4 h-4 mr-2" />
          New Note
        </Button>
      </div>

      {isOffline && (
        <div className="bg-yellow-500/10 text-yellow-600 p-3 rounded-lg flex items-center gap-2">
          <AlertTriangle className="w-5 h-5" />
          <span>Offline Mode. Notes are saved locally and will sync when connected.</span>
        </div>
      )}

      <div className="flex-1 grid md:grid-cols-[300px_1fr] gap-6 min-h-0">
        <PremiumCard className="flex flex-col gap-4 overflow-hidden p-4">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
            <Input 
              placeholder="Search notes..." 
              className="pl-9 bg-background/50"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          
          <div className="flex-1 overflow-y-auto space-y-2 pr-2">
            {filteredNotes.map(note => (
              <button
                key={note.id}
                onClick={() => setActiveNote(note)}
                className={`w-full text-left p-3 rounded-lg transition-all ${
                  activeNote?.id === note.id 
                    ? 'bg-primary text-primary-foreground shadow-sm' 
                    : 'hover:bg-secondary text-foreground'
                }`}
              >
                <div className="font-semibold line-clamp-1">{note.title}</div>
                <div className={`text-xs mt-1 ${activeNote?.id === note.id ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                  {new Date(note.updatedAt).toLocaleDateString()}
                </div>
              </button>
            ))}
          </div>
        </PremiumCard>

        {activeNote ? (
          <PremiumCard gradient className="flex flex-col gap-4 overflow-hidden">
            <div className="flex items-center gap-4">
              <Input 
                value={activeNote.title}
                onChange={(e) => setActiveNote({...activeNote, title: e.target.value})}
                className="text-2xl font-bold border-none bg-transparent px-0 focus-visible:ring-0"
              />
              <Button size="icon" variant="ghost" onClick={handleSave} title="Save to Cache">
                <Save className="w-5 h-5" />
              </Button>
            </div>
            
            <div className="flex items-center gap-2 text-sm text-muted-foreground border-b border-border/50 pb-4">
              <Tag className="w-4 h-4" />
              <Input 
                value={activeNote.tags}
                onChange={(e) => setActiveNote({...activeNote, tags: e.target.value})}
                placeholder="Add tags (comma separated)"
                className="h-8 border-none bg-transparent focus-visible:ring-0 px-0"
              />
            </div>

            <Textarea 
              value={activeNote.content}
              onChange={(e) => setActiveNote({...activeNote, content: e.target.value})}
              placeholder="Start typing your markdown notes here..."
              className="flex-1 resize-none border-none bg-transparent focus-visible:ring-0 px-0 text-base leading-relaxed"
            />
          </PremiumCard>
        ) : (
          <div className="flex items-center justify-center border-2 border-dashed border-border/50 rounded-xl">
            <p className="text-muted-foreground">Select a note or create a new one.</p>
          </div>
        )}
      </div>
    </div>
  );
}

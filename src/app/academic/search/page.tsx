"use client";

import { useState } from "react";
import { PremiumCard } from "@/components/ui/premium-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Sparkles, Database, FileText } from "lucide-react";

export default function SemanticSearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[] | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = () => {
    if (!query) return;
    setIsSearching(true);
    // Mock RAG semantic search result
    setTimeout(() => {
      setResults([
        { id: 1, title: "Process Synchronization in OS", type: "Topic", snippet: "Process synchronization is a way to coordinate processes that use shared resources...", relevance: 98 },
        { id: 2, title: "Banker's Algorithm", type: "Algorithm", snippet: "Deadlock avoidance algorithm that tests for safety by simulating the allocation of predetermined maximum possible amounts of all resources...", relevance: 85 },
        { id: 3, title: "OS End Term 2022", type: "PYQ", snippet: "Q: Explain critical section problem and its solutions.", relevance: 72 },
      ]);
      setIsSearching(false);
    }, 1500);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto p-6 animate-in-slide h-full">
      <div className="flex flex-col items-center text-center mt-12 mb-8">
        <Sparkles className="w-12 h-12 text-primary mb-4" />
        <h1 className="text-4xl font-bold tracking-tight mb-2">Semantic Academic Search</h1>
        <p className="text-muted-foreground text-lg max-w-2xl">
          Search across topics, formulas, labs, and past papers using natural language. Powered by vector embeddings.
        </p>
      </div>

      <div className="relative max-w-2xl mx-auto">
        <div className="relative">
          <Search className="absolute left-4 top-4 h-6 w-6 text-muted-foreground" />
          <Input 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder="Ask anything (e.g. 'How does paging prevent external fragmentation?')" 
            className="pl-14 pr-32 h-14 text-lg rounded-full shadow-lg border-primary/20 bg-background" 
          />
          <Button 
            className="absolute right-2 top-2 h-10 rounded-full px-6"
            onClick={handleSearch}
            disabled={isSearching}
          >
            {isSearching ? "Searching..." : "Search"}
          </Button>
        </div>
      </div>

      {results && (
        <div className="space-y-4 max-w-2xl mx-auto mt-12">
          <h3 className="font-semibold text-muted-foreground flex items-center gap-2">
            <Database className="w-4 h-4" /> Found {results.length} results based on semantic similarity
          </h3>
          {results.map(res => (
            <PremiumCard key={res.id} className="p-5 hover:border-primary/50 cursor-pointer transition-colors">
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-xl font-bold text-primary hover:underline">{res.title}</h4>
                <span className="text-xs font-mono bg-secondary px-2 py-1 rounded text-muted-foreground">{res.relevance}% Match</span>
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1 mb-2">
                 <FileText className="w-3 h-3"/> {res.type}
              </span>
              <p className="text-sm text-foreground/80 leading-relaxed">{res.snippet}</p>
            </PremiumCard>
          ))}
        </div>
      )}
    </div>
  );
}

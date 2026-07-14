import { PremiumCard } from "@/components/ui/premium-card";
import { Button } from "@/components/ui/button";
import { MessageSquare, Mic, UserRound } from "lucide-react";

export default function VivaModulePage() {
  const vivaTopics = [
    { id: 1, subject: "Operating Systems", name: "Deadlocks & Memory Management", difficulty: "Hard" },
    { id: 2, subject: "Data Structures", name: "Trees & Graphs", difficulty: "Medium" },
    { id: 3, subject: "DBMS", name: "Normalization & SQL", difficulty: "Medium" },
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto p-6 animate-in-slide h-full">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2 flex items-center gap-2">
          <MessageSquare className="w-8 h-8 text-primary" /> Viva Prep
        </h1>
        <p className="text-muted-foreground">
          Simulate oral examinations and viva voce with the AI Examiner.
        </p>
      </div>

      <PremiumCard className="bg-primary/5 border-primary/20 p-8 flex flex-col md:flex-row gap-6 items-center">
        <div className="flex-1 space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
             <Mic className="w-6 h-6 text-red-500" /> Start a Mock Viva
          </h2>
          <p className="text-muted-foreground text-sm">
            Select a subject and start a voice or text-based mock viva. The AI will ask you questions based on your syllabus and evaluate your responses in real-time.
          </p>
          <Button size="lg" className="gap-2 bg-red-600 hover:bg-red-700 text-white">
            <Mic className="w-4 h-4" /> Start Voice Session
          </Button>
        </div>
        <div className="w-full md:w-64 h-64 bg-card rounded-xl border flex items-center justify-center flex-col gap-4 shadow-sm">
          <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center">
             <UserRound className="w-12 h-12 text-muted-foreground" />
          </div>
          <span className="font-semibold text-lg">AI Examiner</span>
          <span className="text-xs text-muted-foreground flex items-center gap-1"><div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"/> Online</span>
        </div>
      </PremiumCard>

      <h2 className="text-xl font-bold mt-8">Recommended Topics</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {vivaTopics.map((topic) => (
          <PremiumCard key={topic.id} className="flex flex-col gap-4">
            <div>
              <h3 className="font-bold text-lg">{topic.name}</h3>
              <p className="text-sm text-muted-foreground">{topic.subject}</p>
            </div>
            
            <div className="flex justify-between items-center mt-auto">
              <span className="text-xs font-semibold px-2 py-1 rounded bg-secondary">{topic.difficulty}</span>
              <Button size="sm" variant="outline">Practice</Button>
            </div>
          </PremiumCard>
        ))}
      </div>
    </div>
  );
}

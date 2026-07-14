import { PremiumCard } from "@/components/ui/premium-card";
import { Input } from "@/components/ui/input";
import { FunctionSquare, Search, Copy, Check } from "lucide-react";

export default function FormulaRepositoryPage() {
  const formulas = [
    { id: 1, subject: "Mathematics", topic: "Calculus", name: "Integration by Parts", formula: "∫u dv = uv - ∫v du" },
    { id: 2, subject: "Physics", topic: "Mechanics", name: "Newton's Second Law", formula: "F = m * a" },
    { id: 3, subject: "Computer Science", topic: "Algorithms", name: "Master Theorem", formula: "T(n) = aT(n/b) + f(n)" },
    { id: 4, subject: "Data Structures", topic: "Trees", name: "Max Nodes in Binary Tree", formula: "2^(h+1) - 1" },
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto p-6 animate-in-slide h-full">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2 flex items-center gap-2">
          <FunctionSquare className="w-8 h-8 text-primary" /> Formula Repository
        </h1>
        <p className="text-muted-foreground">
          Quickly search and reference important formulas across all your subjects.
        </p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
        <Input placeholder="Search formulas by name, topic, or subject..." className="pl-10 h-12 text-lg" />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {formulas.map((item) => (
          <PremiumCard key={item.id} className="flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-bold text-lg">{item.name}</h3>
                <p className="text-xs text-muted-foreground">{item.subject} • {item.topic}</p>
              </div>
            </div>
            
            <div className="bg-secondary/50 p-4 rounded-lg flex items-center justify-between border font-mono text-lg group">
              <span>{item.formula}</span>
              <button className="text-muted-foreground hover:text-primary transition-colors opacity-0 group-hover:opacity-100">
                <Copy className="w-5 h-5" />
              </button>
            </div>
          </PremiumCard>
        ))}
      </div>
    </div>
  );
}

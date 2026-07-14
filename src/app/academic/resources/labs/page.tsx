import { PremiumCard } from "@/components/ui/premium-card";
import { Button } from "@/components/ui/button";
import { Beaker, Search, Play, FileCode, CheckCircle } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function LabExplorerPage() {
  const labs = [
    { id: 1, subject: "Operating Systems", name: "Process Synchronization", status: "Completed", language: "C++" },
    { id: 2, subject: "Operating Systems", name: "Banker's Algorithm", status: "Pending", language: "C++" },
    { id: 3, subject: "Data Structures", name: "AVL Tree Implementation", status: "In Progress", language: "Java" },
    { id: 4, subject: "Computer Networks", name: "TCP/IP Socket Programming", status: "Pending", language: "Python" },
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto p-6 animate-in-slide h-full">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2 flex items-center gap-2">
          <Beaker className="w-8 h-8 text-primary" /> Lab Explorer
        </h1>
        <p className="text-muted-foreground">
          Access lab manuals, starter code, and track your practical experiments.
        </p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
        <Input placeholder="Search lab experiments..." className="pl-10 h-12 text-lg" />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {labs.map((lab) => (
          <PremiumCard key={lab.id} className="flex flex-col gap-4">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-lg">{lab.name}</h3>
                <p className="text-sm text-muted-foreground">{lab.subject}</p>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                lab.status === 'Completed' ? 'bg-green-500/10 text-green-500' :
                lab.status === 'In Progress' ? 'bg-amber-500/10 text-amber-500' :
                'bg-secondary text-muted-foreground'
              }`}>
                {lab.status}
              </span>
            </div>

            <div className="flex gap-2 mt-2">
              <span className="text-xs font-semibold bg-secondary px-2 py-1 rounded">{lab.language}</span>
            </div>

            <div className="flex gap-2 mt-4">
              <Button className="flex-1 gap-2" variant="default">
                 <Play className="w-4 h-4" /> Start Lab
              </Button>
              <Button className="flex-1 gap-2" variant="outline">
                 <FileCode className="w-4 h-4" /> Source Code
              </Button>
            </div>
          </PremiumCard>
        ))}
      </div>
    </div>
  );
}

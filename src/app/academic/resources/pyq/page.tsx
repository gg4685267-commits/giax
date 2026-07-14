import { PremiumCard } from "@/components/ui/premium-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Download, FileText, Calendar } from "lucide-react";

export default function PYQExplorerPage() {
  const pyqs = [
    { id: 1, subject: "Data Structures", year: 2023, term: "End Term", type: "Main Exam" },
    { id: 2, subject: "Data Structures", year: 2022, term: "End Term", type: "Main Exam" },
    { id: 3, subject: "Operating Systems", year: 2023, term: "Mid Term", type: "Internal" },
    { id: 4, subject: "Computer Networks", year: 2022, term: "End Term", type: "Main Exam" },
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto p-6 animate-in-slide">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2 flex items-center gap-2">
          <FileText className="w-8 h-8 text-primary" /> PYQ Explorer
        </h1>
        <p className="text-muted-foreground">
          Browse and download Previous Year Questions to prepare for your exams.
        </p>
      </div>

      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search by subject name or code..." className="pl-9" />
        </div>
        <Button variant="outline">Filter by Year</Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pyqs.map((pyq) => (
          <PremiumCard key={pyq.id} className="flex flex-col gap-4">
             <div>
               <div className="flex justify-between items-start mb-2">
                 <span className="text-xs font-semibold bg-secondary px-2 py-1 rounded text-muted-foreground">{pyq.type}</span>
                 <span className="flex items-center gap-1 text-xs text-muted-foreground"><Calendar className="w-3 h-3"/> {pyq.year}</span>
               </div>
               <h3 className="font-bold text-lg">{pyq.subject}</h3>
               <p className="text-sm text-muted-foreground">{pyq.term} Examination</p>
             </div>
             
             <Button className="w-full mt-auto gap-2" variant="secondary">
               <Download className="w-4 h-4" /> Download PDF
             </Button>
          </PremiumCard>
        ))}
      </div>
    </div>
  );
}

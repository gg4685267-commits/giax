"use client";

import { useState } from "react";
import { PremiumCard } from "@/components/ui/premium-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Briefcase, Building, MapPin, Plus, ExternalLink, Calendar } from "lucide-react";

type Job = {
  id: string;
  company: string;
  role: string;
  status: "Wishlist" | "Applied" | "Interview" | "Offer" | "Rejected";
  dateApplied: string;
};

export default function JobTrackerPage() {
  const [jobs, setJobs] = useState<Job[]>([
    { id: "1", company: "Google", role: "Software Engineering Intern", status: "Interview", dateApplied: "2026-06-15" },
    { id: "2", company: "Microsoft", role: "SDE 1", status: "Applied", dateApplied: "2026-07-01" },
    { id: "3", company: "Amazon", role: "SDE Intern", status: "Offer", dateApplied: "2026-05-20" },
    { id: "4", company: "Meta", role: "Frontend Engineer", status: "Rejected", dateApplied: "2026-06-01" },
  ]);

  const getStatusColor = (status: Job['status']) => {
    switch(status) {
      case "Wishlist": return "bg-gray-500/10 text-gray-500";
      case "Applied": return "bg-blue-500/10 text-blue-500";
      case "Interview": return "bg-purple-500/10 text-purple-500";
      case "Offer": return "bg-green-500/10 text-green-500";
      case "Rejected": return "bg-red-500/10 text-red-500";
      default: return "bg-secondary";
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto p-6 animate-in-slide h-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2 flex items-center gap-2">
            <Briefcase className="w-8 h-8 text-primary" /> Job Tracker
          </h1>
          <p className="text-muted-foreground">
            Manage your internship and job applications in one place.
          </p>
        </div>
        <Button className="gap-2"><Plus className="w-4 h-4"/> Add Application</Button>
      </div>

      <div className="grid md:grid-cols-4 gap-4 mb-8">
         <PremiumCard className="p-4 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-blue-500">{jobs.filter(j => j.status === 'Applied').length}</span>
            <span className="text-xs text-muted-foreground uppercase font-semibold">Applied</span>
         </PremiumCard>
         <PremiumCard className="p-4 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-purple-500">{jobs.filter(j => j.status === 'Interview').length}</span>
            <span className="text-xs text-muted-foreground uppercase font-semibold">Interviews</span>
         </PremiumCard>
         <PremiumCard className="p-4 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-green-500">{jobs.filter(j => j.status === 'Offer').length}</span>
            <span className="text-xs text-muted-foreground uppercase font-semibold">Offers</span>
         </PremiumCard>
         <PremiumCard className="p-4 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-red-500">{jobs.filter(j => j.status === 'Rejected').length}</span>
            <span className="text-xs text-muted-foreground uppercase font-semibold">Rejected</span>
         </PremiumCard>
      </div>

      <div className="space-y-4">
        {jobs.map((job) => (
          <PremiumCard key={job.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 hover:border-primary/50 transition-colors cursor-pointer group">
             <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center">
                  <Building className="w-6 h-6 text-muted-foreground" />
                </div>
                <div>
                  <h3 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors">{job.role}</h3>
                  <div className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
                    <span>{job.company}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3"/> Applied: {job.dateApplied}</span>
                  </div>
                </div>
             </div>
             
             <div className="flex items-center gap-4 justify-between sm:justify-end w-full sm:w-auto">
                <span className={`text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider ${getStatusColor(job.status)}`}>
                  {job.status}
                </span>
                <Button variant="ghost" size="icon" className="shrink-0 text-muted-foreground hover:text-foreground">
                  <ExternalLink className="w-4 h-4" />
                </Button>
             </div>
          </PremiumCard>
        ))}
      </div>
    </div>
  );
}

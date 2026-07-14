"use client";

import React, { useState, useEffect } from "react";
import { PremiumCard } from "@/components/ui/premium-card";
import { Button } from "@/components/ui/button";
import { Plus, Building, MapPin, Calendar, MoreVertical, AlertTriangle } from "lucide-react";
import { CacheDB } from "@/lib/idb-cache";

type JobStatus = "DRAFT" | "APPLIED" | "INTERVIEW" | "OFFER" | "REJECTED";

interface Job {
  id: string;
  company: string;
  position: string;
  status: JobStatus;
  date: string;
}

const initialJobs: Job[] = [
  { id: "1", company: "Google", position: "Software Engineering Intern", status: "APPLIED", date: "Oct 15" },
  { id: "2", company: "Microsoft", position: "SWE Intern", status: "INTERVIEW", date: "Oct 12" },
  { id: "3", company: "StartupInc", position: "Full Stack Intern", status: "OFFER", date: "Oct 01" },
  { id: "4", company: "Amazon", position: "SDE Intern", status: "REJECTED", date: "Sep 20" },
];

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    // Offline detection
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    setIsOffline(!navigator.onLine);

    CacheDB.getItem<Job[]>("jobs_data").then(data => {
      if (data && data.length > 0) {
        setJobs(data);
      } else {
        setJobs(initialJobs);
        CacheDB.setItem("jobs_data", initialJobs);
      }
    });

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  const statuses: JobStatus[] = ["DRAFT", "APPLIED", "INTERVIEW", "OFFER", "REJECTED"];

  const getStatusColor = (status: JobStatus) => {
    switch (status) {
      case "DRAFT": return "bg-gray-500/20 text-gray-700 dark:text-gray-300";
      case "APPLIED": return "bg-blue-500/20 text-blue-700 dark:text-blue-300";
      case "INTERVIEW": return "bg-purple-500/20 text-purple-700 dark:text-purple-300";
      case "OFFER": return "bg-green-500/20 text-green-700 dark:text-green-300";
      case "REJECTED": return "bg-red-500/20 text-red-700 dark:text-red-300";
    }
  };

  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData("jobId", id);
  };

  const handleDrop = (e: React.DragEvent, status: JobStatus) => {
    e.preventDefault();
    const id = e.dataTransfer.getData("jobId");
    const updated = jobs.map(j => j.id === id ? { ...j, status } : j);
    setJobs(updated);
    CacheDB.setItem("jobs_data", updated);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  return (
    <div className="animate-in-slide space-y-8 p-6 h-full flex flex-col max-w-[1600px] mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="space-y-1">
          <h1 className="text-4xl font-bold tracking-tight">Job Tracker</h1>
          <p className="text-muted-foreground">Manage your applications and upcoming interviews.</p>
        </div>
        <Button className="shrink-0">
          <Plus className="w-4 h-4 mr-2" />
          Add Application
        </Button>
      </div>

      {isOffline && (
        <div className="bg-yellow-500/10 text-yellow-600 p-3 rounded-lg flex items-center gap-2">
          <AlertTriangle className="w-5 h-5" />
          <span>Offline Mode. Changes are saved locally and will sync when connected.</span>
        </div>
      )}

      <div className="flex-1 flex gap-6 overflow-x-auto pb-4 snap-x">
        {statuses.map(status => (
          <div 
            key={status} 
            className="flex-shrink-0 w-80 flex flex-col gap-4 snap-start"
            onDrop={(e) => handleDrop(e, status)}
            onDragOver={handleDragOver}
          >
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-sm tracking-wider flex items-center gap-2">
                <span className={`px-2 py-0.5 rounded text-xs ${getStatusColor(status)}`}>
                  {status}
                </span>
                <span className="text-muted-foreground text-xs">
                  {jobs.filter(j => j.status === status).length}
                </span>
              </h2>
            </div>

            <div className="flex-1 flex flex-col gap-3 min-h-[200px] bg-secondary/30 rounded-xl p-3 border border-border/50">
              {jobs.filter(j => j.status === status).map(job => (
                <div 
                  key={job.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, job.id)}
                  className="bg-card border border-border/50 p-4 rounded-lg shadow-sm hover:shadow-md hover:border-primary/30 transition-all cursor-grab active:cursor-grabbing group"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-sm line-clamp-1" title={job.position}>{job.position}</h3>
                    <button className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex items-center text-xs text-muted-foreground gap-1.5 mb-3">
                    <Building className="w-3.5 h-3.5" />
                    <span className="line-clamp-1">{job.company}</span>
                  </div>
                  <div className="flex items-center justify-between mt-auto pt-3 border-t border-border/50">
                    <div className="flex items-center text-xs text-muted-foreground gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{job.date}</span>
                    </div>
                    <div className={`w-2 h-2 rounded-full ${getStatusColor(job.status).split(' ')[0]}`} />
                  </div>
                </div>
              ))}
              {jobs.filter(j => j.status === status).length === 0 && (
                <div className="h-24 border-2 border-dashed border-border/50 rounded-lg flex items-center justify-center text-muted-foreground text-xs italic">
                  Drop here
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

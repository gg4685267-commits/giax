import { PremiumCard } from "@/components/ui/premium-card";
import { Button } from "@/components/ui/button";
import { FolderGit2, Plus, Globe, Code } from "lucide-react";

export default function ProjectsShowcasePage() {
  const projects = [
    { id: 1, name: "GIAx Academic OS", desc: "A comprehensive operating system for students.", tech: ["Next.js", "Prisma", "Tailwind"], github: "#", live: "#" },
    { id: 2, name: "AI Resume Analyzer", desc: "ATS scoring system using NLP.", tech: ["Python", "FastAPI", "React"], github: "#", live: null },
    { id: 3, name: "Smart Attendance App", desc: "Mobile app for tracking college attendance.", tech: ["React Native", "Firebase"], github: "#", live: "#" },
  ];

  return (
    <div className="space-y-6 max-w-6xl mx-auto p-6 animate-in-slide h-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2 flex items-center gap-2">
            <FolderGit2 className="w-8 h-8 text-primary" /> Projects Showcase
          </h1>
          <p className="text-muted-foreground">
            Manage your personal and academic projects to feature on your portfolio.
          </p>
        </div>
        <Button className="gap-2"><Plus className="w-4 h-4"/> New Project</Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <PremiumCard key={project.id} className="flex flex-col h-full">
             <div className="mb-4 flex-1">
               <h3 className="font-bold text-xl mb-2">{project.name}</h3>
               <p className="text-sm text-muted-foreground">{project.desc}</p>
             </div>
             
             <div className="flex flex-wrap gap-2 mb-6">
               {project.tech.map(t => (
                 <span key={t} className="text-xs bg-secondary text-muted-foreground px-2 py-1 rounded-full font-medium">{t}</span>
               ))}
             </div>

             <div className="flex gap-3 mt-auto pt-4 border-t border-border/50">
               {project.github && (
                 <Button variant="outline" size="sm" className="flex-1 gap-2">
                   <Code className="w-4 h-4" /> Code
                 </Button>
               )}
               {project.live && (
                 <Button variant="default" size="sm" className="flex-1 gap-2">
                   <Globe className="w-4 h-4" /> View Live
                 </Button>
               )}
             </div>
          </PremiumCard>
        ))}
      </div>
    </div>
  );
}

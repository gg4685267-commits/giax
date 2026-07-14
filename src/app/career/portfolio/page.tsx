import { PremiumCard } from "@/components/ui/premium-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LayoutTemplate, Eye, Share2, Sparkles, CheckCircle2 } from "lucide-react";

export default function PortfolioBuilderPage() {
  return (
    <div className="space-y-6 max-w-5xl mx-auto p-6 animate-in-slide h-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2 flex items-center gap-2">
            <LayoutTemplate className="w-8 h-8 text-primary" /> Portfolio Builder
          </h1>
          <p className="text-muted-foreground">
            Generate a stunning, ATS-friendly personal website automatically from your profile and projects.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2"><Eye className="w-4 h-4"/> Preview</Button>
          <Button className="gap-2"><Share2 className="w-4 h-4"/> Publish</Button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-1 space-y-4">
          <PremiumCard className="p-4 bg-primary/10 border-primary/30 flex flex-col items-center justify-center text-center space-y-3">
             <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
               <Sparkles className="w-8 h-8 text-primary-foreground" />
             </div>
             <h3 className="font-bold text-lg">AI Auto-Build</h3>
             <p className="text-sm text-muted-foreground">Keep your profile and projects updated. We'll handle the design and hosting.</p>
             <Button variant="default" className="w-full mt-2">Sync Latest Changes</Button>
          </PremiumCard>

          <PremiumCard className="p-4 space-y-3">
            <h3 className="font-bold border-b pb-2">Included Sections</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center justify-between"><span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500"/> About Me</span> <span>Auto</span></li>
              <li className="flex items-center justify-between"><span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500"/> Projects</span> <span>Auto</span></li>
              <li className="flex items-center justify-between"><span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500"/> Skills</span> <span>Auto</span></li>
              <li className="flex items-center justify-between"><span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500"/> Resume</span> <span>Auto</span></li>
            </ul>
          </PremiumCard>
        </div>

        <div className="md:col-span-2 space-y-4">
          <PremiumCard className="p-6">
            <h2 className="text-xl font-bold mb-4">Domain Settings</h2>
            <div className="space-y-4">
               <div className="space-y-2">
                 <label className="text-sm font-medium">Your GIAx Subdomain</label>
                 <div className="flex items-center gap-2">
                   <Input defaultValue="student-name" className="max-w-[200px]" />
                   <span className="text-muted-foreground">.giax.dev</span>
                   <Button variant="secondary">Save</Button>
                 </div>
               </div>
               
               <div className="pt-4 border-t">
                 <label className="text-sm font-medium block mb-2">Custom Domain (Pro)</label>
                 <div className="flex items-center gap-2">
                   <Input placeholder="e.g. www.myname.com" disabled />
                   <Button disabled>Connect</Button>
                 </div>
               </div>
            </div>
          </PremiumCard>

          <PremiumCard className="p-0 overflow-hidden">
             <div className="bg-secondary/50 p-3 border-b flex gap-2">
               <div className="w-3 h-3 rounded-full bg-red-400"></div>
               <div className="w-3 h-3 rounded-full bg-amber-400"></div>
               <div className="w-3 h-3 rounded-full bg-green-400"></div>
             </div>
             <div className="aspect-[16/10] bg-background relative flex items-center justify-center">
                <div className="text-center space-y-4">
                  <h1 className="text-4xl font-bold">Hi, I'm [Student Name]</h1>
                  <p className="text-xl text-muted-foreground">Computer Science Student @ University</p>
                  <p className="text-sm text-primary animate-pulse">Live Preview Loading...</p>
                </div>
             </div>
          </PremiumCard>
        </div>
      </div>
    </div>
  );
}

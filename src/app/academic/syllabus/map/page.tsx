import { ConceptGraph } from "@/components/academic/concept-graph";
import { Network } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Syllabus Map · GIAx",
};

export default function SyllabusMapPage() {
  return (
    <div className="container max-w-7xl py-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <Network className="w-8 h-8 text-primary" />
            Prerequisite Map
          </h1>
          <p className="text-muted-foreground mt-2 text-lg">
            Visualize how concepts connect across your syllabus. Master foundational topics before tackling advanced ones.
          </p>
        </div>
        <Link 
          href="/academic/syllabus"
          className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
        >
          Back to Syllabus
        </Link>
      </div>

      <div className="rounded-xl border shadow-sm overflow-hidden bg-card">
        <ConceptGraph />
      </div>
    </div>
  );
}

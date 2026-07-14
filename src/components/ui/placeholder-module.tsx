import React from 'react';

interface PlaceholderModuleProps {
  title: string;
  description: string;
  moduleName: string;
}

export function PlaceholderModule({ title, description, moduleName }: PlaceholderModuleProps) {
  return (
    <div className="flex flex-col gap-4 h-full">
      <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
      <p className="text-muted-foreground">{description}</p>
      <div className="flex-1 rounded-lg border border-dashed flex items-center justify-center">
        <p className="text-muted-foreground">{moduleName}</p>
      </div>
    </div>
  );
}

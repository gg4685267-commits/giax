"use client";

import { useState, useCallback } from "react";
import { Upload, FileText, File, X, AlertCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface UploadZoneProps {
  onUpload: (file: File) => void;
  accept?: string;
  isProcessing?: boolean;
}

export function UploadZone({ onUpload, accept = ".pdf,.png,.jpg,.jpeg", isProcessing = false }: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragging(true);
    } else if (e.type === "dragleave") {
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setSelectedFile(file);
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleProcess = () => {
    if (selectedFile) {
      onUpload(selectedFile);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-6">
      {!selectedFile ? (
        <Card
          className={`border-2 border-dashed p-12 flex flex-col items-center justify-center transition-all ${
            isDragging
              ? "border-primary bg-primary/10"
              : "border-muted-foreground/20 hover:border-primary/50 hover:bg-accent/50"
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <div className="rounded-full bg-primary/10 p-4 mb-4">
            <Upload className="w-8 h-8 text-primary" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Upload Syllabus</h3>
          <p className="text-muted-foreground text-center mb-6">
            Drag and drop your syllabus PDF or image here, or click to browse.
          </p>
          <div>
            <Button type="button" onClick={() => document.getElementById('file-upload')?.click()}>
              Browse Files
            </Button>
            <input
              id="file-upload"
              type="file"
              className="hidden"
              accept={accept}
              onChange={handleChange}
            />
          </div>
          <p className="text-xs text-muted-foreground mt-4">
            Supported formats: PDF, PNG, JPG (Max 10MB)
          </p>
        </Card>
      ) : (
        <Card className="p-6 border-primary/20 bg-primary/5">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-background rounded-lg border shadow-sm">
                <FileText className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-lg line-clamp-1">{selectedFile.name}</h4>
                <p className="text-sm text-muted-foreground">
                  {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </div>
            {!isProcessing && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSelectedFile(null)}
                className="text-muted-foreground hover:text-destructive"
              >
                <X className="w-5 h-5" />
              </Button>
            )}
          </div>
          
          <div className="mt-6 flex justify-end">
            <Button 
              onClick={handleProcess} 
              disabled={isProcessing}
              className="w-full sm:w-auto"
            >
              {isProcessing ? (
                <span className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full border-2 border-background border-t-transparent animate-spin" />
                  Analyzing Syllabus...
                </span>
              ) : (
                "Process Syllabus"
              )}
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}

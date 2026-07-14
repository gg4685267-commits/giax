"use client";

import * as React from "react";
import { BrainCircuit } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

export function FloatingAIAssistant() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="mb-4 w-[350px] rounded-xl border bg-background shadow-xl"
          >
            <div className="flex h-12 items-center justify-between border-b px-4">
              <h3 className="font-semibold">Student Intelligence Engine</h3>
              <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="h-8 w-8">
                <span className="sr-only">Close</span>
                &times;
              </Button>
            </div>
            <div className="p-4 h-[400px] flex flex-col">
              <div className="flex-1 overflow-y-auto">
                <p className="text-sm text-muted-foreground">How can I assist you with your studies or career goals today?</p>
              </div>
              <div className="mt-4 border-t pt-4">
                <input
                  type="text"
                  placeholder="Ask me anything..."
                  className="w-full rounded-md border bg-muted/50 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <Button
        onClick={() => setIsOpen(!isOpen)}
        size="icon"
        className="h-14 w-14 rounded-full shadow-lg hover:shadow-xl transition-all"
      >
        <BrainCircuit className="h-6 w-6" />
        <span className="sr-only">Toggle AI Assistant</span>
      </Button>
    </div>
  );
}

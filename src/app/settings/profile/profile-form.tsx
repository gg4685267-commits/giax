"use client";

import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { updateProfile } from "./actions";

export interface ProfileFormData {
  university?: string | null;
  major?: string | null;
  graduationYear?: number | null;
  gpa?: number | null;
}

export function ProfileForm({ initialData }: { initialData: ProfileFormData }) {
  const [isPending, startTransition] = useTransition();

  async function handleSubmit(formData: FormData) {
    startTransition(async () => {
      try {
        const result = await updateProfile(formData);
        if (result.success) {
          toast.success("Profile updated successfully!");
        }
      } catch (error) {
        toast.error("Failed to update profile");
      }
    });
  }

  return (
    <form action={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="university" className="text-sm font-medium">University</label>
          <Input 
            id="university" 
            name="university" 
            placeholder="e.g. MIT" 
            defaultValue={initialData.university || ""}
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="major" className="text-sm font-medium">Major</label>
          <Input 
            id="major" 
            name="major" 
            placeholder="e.g. Computer Science" 
            defaultValue={initialData.major || ""}
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="graduationYear" className="text-sm font-medium">Graduation Year</label>
          <Input 
            id="graduationYear" 
            name="graduationYear" 
            type="number" 
            placeholder="2027" 
            defaultValue={initialData.graduationYear || ""}
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="gpa" className="text-sm font-medium">Current GPA</label>
          <Input 
            id="gpa" 
            name="gpa" 
            type="number" 
            step="0.01" 
            placeholder="3.8" 
            defaultValue={initialData.gpa || ""}
          />
        </div>
      </div>
      
      <div className="flex justify-end mt-6">
        <Button type="submit" disabled={isPending}>
          {isPending ? "Saving..." : "Save Changes"}
        </Button>
      </div>
    </form>
  );
}

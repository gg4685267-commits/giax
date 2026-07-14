export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      activity_log: {
        Row: {
          created_at: string
          detail: string | null
          id: string
          metadata: Json
          type: string
          user_id: string
        }
        Insert: {
          created_at?: string
          detail?: string | null
          id?: string
          metadata?: Json
          type: string
          user_id: string
        }
        Update: {
          created_at?: string
          detail?: string | null
          id?: string
          metadata?: Json
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          accent_color: string | null
          avatar_url: string | null
          bio: string | null
          created_at: string
          daily_goal_minutes: number
          date_format: string
          default_session_minutes: number
          email: string | null
          full_name: string | null
          gpa: number | null
          graduation_year: number | null
          id: string
          locale: string
          major: string | null
          onboarding_complete: boolean
          target_exam_date: string | null
          timezone: string
          university: string | null
          updated_at: string
          week_start: string
        }
        Insert: {
          accent_color?: string | null
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          daily_goal_minutes?: number
          date_format?: string
          default_session_minutes?: number
          email?: string | null
          full_name?: string | null
          gpa?: number | null
          graduation_year?: number | null
          id: string
          locale?: string
          major?: string | null
          onboarding_complete?: boolean
          target_exam_date?: string | null
          timezone?: string
          university?: string | null
          updated_at?: string
          week_start?: string
        }
        Update: {
          accent_color?: string | null
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          daily_goal_minutes?: number
          date_format?: string
          default_session_minutes?: number
          email?: string | null
          full_name?: string | null
          gpa?: number | null
          graduation_year?: number | null
          id?: string
          locale?: string
          major?: string | null
          onboarding_complete?: boolean
          target_exam_date?: string | null
          timezone?: string
          university?: string | null
          updated_at?: string
          week_start?: string
        }
        Relationships: []
      }
      quiz_attempts: {
        Row: {
          created_at: string
          id: string
          score: number
          subject_id: string
          total: number
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          score?: number
          subject_id: string
          total?: number
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          score?: number
          subject_id?: string
          total?: number
          user_id?: string
        }
        Relationships: []
      }
      saved_items: {
        Row: {
          created_at: string
          id: string
          kind: string
          ref_id: string
          title: string | null
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          kind: string
          ref_id: string
          title?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          kind?: string
          ref_id?: string
          title?: string | null
          user_id?: string
        }
        Relationships: []
      }
      study_goals: {
        Row: {
          completed: boolean
          created_at: string
          due_date: string | null
          id: string
          subject_id: string | null
          target_minutes: number
          title: string
          user_id: string
        }
        Insert: {
          completed?: boolean
          created_at?: string
          due_date?: string | null
          id?: string
          subject_id?: string | null
          target_minutes?: number
          title: string
          user_id: string
        }
        Update: {
          completed?: boolean
          created_at?: string
          due_date?: string | null
          id?: string
          subject_id?: string | null
          target_minutes?: number
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      study_sessions: {
        Row: {
          created_at: string
          id: string
          minutes: number
          subject_id: string
          topic: string | null
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          minutes?: number
          subject_id: string
          topic?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          minutes?: number
          subject_id?: string
          topic?: string | null
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: { [_ in never]: never }
    Functions: {
      delete_current_user: { Args: Record<PropertyKey, never>; Returns: undefined }
    }
    Enums: { [_ in never]: never }
    CompositeTypes: { [_ in never]: never }
  }
}

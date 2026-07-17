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
      github_cache: {
        Row: {
          user_id: string
          username: string
          payload: Json
          fetched_at: string
          error: string | null
          created_at: string
        }
        Insert: {
          user_id: string
          username: string
          payload: Json
          fetched_at?: string
          error?: string | null
          created_at?: string
        }
        Update: {
          user_id?: string
          username?: string
          payload?: Json
          fetched_at?: string
          error?: string | null
          created_at?: string
        }
        Relationships: []
      }
      push_subscriptions: {
        Row: {
          id: string
          user_id: string
          endpoint: string
          p256dh: string
          auth: string
          user_agent: string | null
          created_at: string
          last_used_at: string | null
          failed_at: string | null
        }
        Insert: {
          id?: string
          user_id: string
          endpoint: string
          p256dh: string
          auth: string
          user_agent?: string | null
          created_at?: string
          last_used_at?: string | null
          failed_at?: string | null
        }
        Update: {
          id?: string
          user_id?: string
          endpoint?: string
          p256dh?: string
          auth?: string
          user_agent?: string | null
          created_at?: string
          last_used_at?: string | null
          failed_at?: string | null
        }
        Relationships: []
      }
      notification_prefs: {
        Row: {
          user_id: string
          attendance_push: boolean
          attendance_sms: boolean
          attendance_whatsapp: boolean
          attendance_threshold: number
          quiet_hours_start: number
          quiet_hours_end: number
          updated_at: string
        }
        Insert: {
          user_id: string
          attendance_push?: boolean
          attendance_sms?: boolean
          attendance_whatsapp?: boolean
          attendance_threshold?: number
          quiet_hours_start?: number
          quiet_hours_end?: number
          updated_at?: string
        }
        Update: {
          user_id?: string
          attendance_push?: boolean
          attendance_sms?: boolean
          attendance_whatsapp?: boolean
          attendance_threshold?: number
          quiet_hours_start?: number
          quiet_hours_end?: number
          updated_at?: string
        }
        Relationships: []
      }
      notification_log: {
        Row: {
          id: string
          user_id: string
          kind: string
          channel: string
          sent_on: string
          status: string
          detail: string | null
          provider_id: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          kind: string
          channel: string
          sent_on?: string
          status?: string
          detail?: string | null
          provider_id?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          kind?: string
          channel?: string
          sent_on?: string
          status?: string
          detail?: string | null
          provider_id?: string | null
          created_at?: string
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
          onboarding_complete: boolean
          telemetry_flags: Json
          feature_flags: Json
          target_exam_date: string | null
          timezone: string
          updated_at: string
          week_start: string
          // Captured by the multi-step sign-up and mapped in by handle_new_user().
          preferred_name: string | null
          username: string | null
          phone: string | null
          country_code: string | null
          college: string | null
          degree: string | null
          branch: string | null
          semester: number | null
          year: number | null
          student_id: string | null
          roll_number: string | null
          learning_goals: string[] | null
          programming_languages: string[] | null
          skills: string[] | null
          interests: string[] | null
          career_goal: string | null
          github_username: string | null
          linkedin_url: string | null
          portfolio_url: string | null
          signup_step: number
          phone_verified_at: string | null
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
          onboarding_complete?: boolean
          telemetry_flags?: Json
          feature_flags?: Json
          target_exam_date?: string | null
          timezone?: string
          updated_at?: string
          week_start?: string
          preferred_name?: string | null
          username?: string | null
          phone?: string | null
          country_code?: string | null
          college?: string | null
          degree?: string | null
          branch?: string | null
          semester?: number | null
          year?: number | null
          student_id?: string | null
          roll_number?: string | null
          learning_goals?: string[] | null
          programming_languages?: string[] | null
          skills?: string[] | null
          interests?: string[] | null
          career_goal?: string | null
          github_username?: string | null
          linkedin_url?: string | null
          portfolio_url?: string | null
          signup_step?: number
          phone_verified_at?: string | null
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
          onboarding_complete?: boolean
          telemetry_flags?: Json
          feature_flags?: Json
          target_exam_date?: string | null
          timezone?: string
          updated_at?: string
          week_start?: string
          preferred_name?: string | null
          username?: string | null
          phone?: string | null
          country_code?: string | null
          college?: string | null
          degree?: string | null
          branch?: string | null
          semester?: number | null
          year?: number | null
          student_id?: string | null
          roll_number?: string | null
          learning_goals?: string[] | null
          programming_languages?: string[] | null
          skills?: string[] | null
          interests?: string[] | null
          career_goal?: string | null
          github_username?: string | null
          linkedin_url?: string | null
          portfolio_url?: string | null
          signup_step?: number
          phone_verified_at?: string | null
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
      responses: {
        Row: {
          id: string
          user_id: string
          question_id: string
          concept_id: string
          subject_id: string
          chosen_index: number | null
          correct: boolean
          confidence: number
          misconception_id: string | null
          latency_ms: number | null
          paper_id: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          question_id: string
          concept_id: string
          subject_id: string
          chosen_index?: number | null
          correct: boolean
          confidence?: number
          misconception_id?: string | null
          latency_ms?: number | null
          paper_id?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          question_id?: string
          concept_id?: string
          subject_id?: string
          chosen_index?: number | null
          correct?: boolean
          confidence?: number
          misconception_id?: string | null
          latency_ms?: number | null
          paper_id?: string | null
          created_at?: string
        }
        Relationships: []
      }
      concept_state: {
        Row: {
          user_id: string
          concept_id: string
          subject_id: string
          mastery: number
          stability: number
          reps: number
          lapses: number
          brier_sum: number
          brier_n: number
          last_seen_at: string
          updated_at: string
        }
        Insert: {
          user_id: string
          concept_id: string
          subject_id: string
          mastery?: number
          stability?: number
          reps?: number
          lapses?: number
          brier_sum?: number
          brier_n?: number
          last_seen_at?: string
          updated_at?: string
        }
        Update: {
          user_id?: string
          concept_id?: string
          subject_id?: string
          mastery?: number
          stability?: number
          reps?: number
          lapses?: number
          brier_sum?: number
          brier_n?: number
          last_seen_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      misconception_state: {
        Row: {
          user_id: string
          misconception_id: string
          hits: number
          last_hit_at: string
          resolved: boolean
        }
        Insert: {
          user_id: string
          misconception_id: string
          hits?: number
          last_hit_at?: string
          resolved?: boolean
        }
        Update: {
          user_id?: string
          misconception_id?: string
          hits?: number
          last_hit_at?: string
          resolved?: boolean
        }
        Relationships: []
      }
      autopsies: {
        Row: {
          id: string
          user_id: string
          paper_id: string
          subject_id: string
          score: number
          total: number
          findings: Json
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          paper_id: string
          subject_id: string
          score?: number
          total?: number
          findings?: Json
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          paper_id?: string
          subject_id?: string
          score?: number
          total?: number
          findings?: Json
          created_at?: string
        }
        Relationships: []
      }
      readiness_snapshots: {
        Row: {
          id: string
          user_id: string
          subject_id: string
          exam_date: string | null
          predicted: number
          ci_low: number
          ci_high: number
          evidence_n: number
          actual: number | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          subject_id: string
          exam_date?: string | null
          predicted: number
          ci_low: number
          ci_high: number
          evidence_n?: number
          actual?: number | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          subject_id?: string
          exam_date?: string | null
          predicted?: number
          ci_low?: number
          ci_high?: number
          evidence_n?: number
          actual?: number | null
          created_at?: string
        }
        Relationships: []
      }
      kg_concepts: {
        Row: {
          id: string
          source: string
          external_id: string
          name: string
          level: string
          description: string | null
          keywords: string[] | null
          wikidata_id: string | null
          wikipedia_url: string | null
          works_count: number | null
          cited_by_count: number | null
          created_at: string
        }
        Insert: {
          id: string
          source: string
          external_id: string
          name: string
          level: string
          description?: string | null
          keywords?: string[] | null
          wikidata_id?: string | null
          wikipedia_url?: string | null
          works_count?: number | null
          cited_by_count?: number | null
          created_at?: string
        }
        Update: {
          id?: string
          source?: string
          external_id?: string
          name?: string
          level?: string
          description?: string | null
          keywords?: string[] | null
          wikidata_id?: string | null
          wikipedia_url?: string | null
          works_count?: number | null
          cited_by_count?: number | null
          created_at?: string
        }
        Relationships: []
      }
      kg_edges: {
        Row: { from_id: string; to_id: string; relation: string; weight: number }
        Insert: { from_id: string; to_id: string; relation: string; weight?: number }
        Update: { from_id?: string; to_id?: string; relation?: string; weight?: number }
        Relationships: []
      }
      kg_syllabus_links: {
        Row: { concept_id: string; topic_id: string; subject_id: string; confidence: number }
        Insert: { concept_id: string; topic_id: string; subject_id: string; confidence?: number }
        Update: { concept_id?: string; topic_id?: string; subject_id?: string; confidence?: number }
        Relationships: []
      }
      attendance_records: {
        Row: { id: string; user_id: string; subject_id: string; class_date: string; status: string; note: string | null; created_at: string }
        Insert: { id?: string; user_id: string; subject_id: string; class_date: string; status: string; note?: string | null; created_at?: string }
        Update: { id?: string; user_id?: string; subject_id?: string; class_date?: string; status?: string; note?: string | null; created_at?: string }
        Relationships: []
      }
      attendance_config: {
        Row: { user_id: string; subject_id: string; total_planned: number; required_percent: number }
        Insert: { user_id: string; subject_id: string; total_planned?: number; required_percent?: number }
        Update: { user_id?: string; subject_id?: string; total_planned?: number; required_percent?: number }
        Relationships: []
      }
      semester_results: {
        Row: {
          id: string; user_id: string; semester: number; subject_id: string
          subject_name: string | null; credits: number
          internal_marks: number | null; internal_max: number
          external_marks: number | null; external_max: number
          created_at: string; updated_at: string
        }
        Insert: {
          id?: string; user_id: string; semester: number; subject_id: string
          subject_name?: string | null; credits?: number
          internal_marks?: number | null; internal_max?: number
          external_marks?: number | null; external_max?: number
          created_at?: string; updated_at?: string
        }
        Update: {
          id?: string; user_id?: string; semester?: number; subject_id?: string
          subject_name?: string | null; credits?: number
          internal_marks?: number | null; internal_max?: number
          external_marks?: number | null; external_max?: number
          created_at?: string; updated_at?: string
        }
        Relationships: []
      }
    }
    Views: { [_ in never]: never }
    Functions: {
      dispatch_scan: { Args: Record<PropertyKey, never>; Returns: Json }
      dispatch_claim: { Args: { p_user: string; p_kind: string; p_channel: string }; Returns: string | null }
      dispatch_finish: {
        Args: { p_id: string; p_status: string; p_detail?: string | null; p_provider_id?: string | null }
        Returns: undefined
      }
      dispatch_mark_sub_failed: { Args: { p_id: string }; Returns: undefined }
      delete_current_user: { Args: Record<PropertyKey, never>; Returns: undefined }
      /** Handle availability for the sign-up form; callable while anonymous. */
      username_available: { Args: { candidate: string }; Returns: boolean }
      /** 0–100 profile completeness, computed in SQL so every surface agrees. */
      profile_completion: { Args: { p_id: string }; Returns: number }
    }
    Enums: { [_ in never]: never }
    CompositeTypes: { [_ in never]: never }
  }
}

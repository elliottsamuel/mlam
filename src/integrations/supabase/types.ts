export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      app_progress: {
        Row: {
          journeys: Json
          updated_at: string
          user_id: string
        }
        Insert: {
          journeys?: Json
          updated_at?: string
          user_id: string
        }
        Update: {
          journeys?: Json
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      call_prep_shares: {
        Row: {
          area: string | null
          created_at: string
          details: string | null
          extra: Json | null
          id: string
          kind: string | null
          name: string | null
          session_id: string | null
        }
        Insert: {
          area?: string | null
          created_at?: string
          details?: string | null
          extra?: Json | null
          id?: string
          kind?: string | null
          name?: string | null
          session_id?: string | null
        }
        Update: {
          area?: string | null
          created_at?: string
          details?: string | null
          extra?: Json | null
          id?: string
          kind?: string | null
          name?: string | null
          session_id?: string | null
        }
        Relationships: []
      }
      daa_workshop_time_requests: {
        Row: {
          created_at: string
          email: string
          id: string
          preferred_time: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          preferred_time: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          preferred_time?: string
        }
        Relationships: []
      }
      delta_bridging_signups: {
        Row: {
          created_at: string
          email: string
          first_name: string | null
          id: string
        }
        Insert: {
          created_at?: string
          email: string
          first_name?: string | null
          id?: string
        }
        Update: {
          created_at?: string
          email?: string
          first_name?: string | null
          id?: string
        }
        Relationships: []
      }
      elite_applications: {
        Row: {
          created_at: string
          email: string
          id: string
          intention: string | null
          name: string | null
          session_id: string | null
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          intention?: string | null
          name?: string | null
          session_id?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          intention?: string | null
          name?: string | null
          session_id?: string | null
        }
        Relationships: []
      }
      experience_notes: {
        Row: {
          created_at: string
          id: string
          note: string
          session_id: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          note: string
          session_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          note?: string
          session_id?: string | null
        }
        Relationships: []
      }
      live_presenter_applications: {
        Row: {
          call_date: string
          created_at: string
          email: string
          id: string
          message: string
          name: string
        }
        Insert: {
          call_date?: string
          created_at?: string
          email: string
          id?: string
          message: string
          name: string
        }
        Update: {
          call_date?: string
          created_at?: string
          email?: string
          id?: string
          message?: string
          name?: string
        }
        Relationships: []
      }
      membership_votes: {
        Row: {
          anonymous: boolean
          avatar: string | null
          created_at: string
          display_name: string | null
          email: string
          hidden: boolean
          id: string
          kind: string
          note: string | null
          note_public: boolean
          program_id: string
          session_id: string | null
        }
        Insert: {
          anonymous?: boolean
          avatar?: string | null
          created_at?: string
          display_name?: string | null
          email: string
          hidden?: boolean
          id?: string
          kind?: string
          note?: string | null
          note_public?: boolean
          program_id: string
          session_id?: string | null
        }
        Update: {
          anonymous?: boolean
          avatar?: string | null
          created_at?: string
          display_name?: string | null
          email?: string
          hidden?: boolean
          id?: string
          kind?: string
          note?: string | null
          note_public?: boolean
          program_id?: string
          session_id?: string | null
        }
        Relationships: []
      }
      mlam_call_signups: {
        Row: {
          created_at: string
          email: string
          form_id: string
          id: string
          source: string
        }
        Insert: {
          created_at?: string
          email: string
          form_id: string
          id?: string
          source?: string
        }
        Update: {
          created_at?: string
          email?: string
          form_id?: string
          id?: string
          source?: string
        }
        Relationships: []
      }
      pmf_course_preorders: {
        Row: {
          courses: number[]
          created_at: string
          email: string
          id: string
          total: number
        }
        Insert: {
          courses: number[]
          created_at?: string
          email: string
          id?: string
          total: number
        }
        Update: {
          courses?: number[]
          created_at?: string
          email?: string
          id?: string
          total?: number
        }
        Relationships: []
      }
      pmf_session_time_requests: {
        Row: {
          created_at: string
          email: string | null
          id: string
          preferred_time: string
          time_zone: string
        }
        Insert: {
          created_at?: string
          email?: string | null
          id?: string
          preferred_time: string
          time_zone: string
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          preferred_time?: string
          time_zone?: string
        }
        Relationships: []
      }
      replay_notes: {
        Row: {
          created_at: string
          email: string | null
          hidden: boolean
          id: string
          note: string
          replay_id: string
          session_id: string
          share_with_mystic: boolean
          share_with_students: boolean
          video_seconds: number
        }
        Insert: {
          created_at?: string
          email?: string | null
          hidden?: boolean
          id: string
          note: string
          replay_id: string
          session_id: string
          share_with_mystic?: boolean
          share_with_students?: boolean
          video_seconds?: number
        }
        Update: {
          created_at?: string
          email?: string | null
          hidden?: boolean
          id?: string
          note?: string
          replay_id?: string
          session_id?: string
          share_with_mystic?: boolean
          share_with_students?: boolean
          video_seconds?: number
        }
        Relationships: []
      }
      show_contestant_applications: {
        Row: {
          challenge: string
          created_at: string
          email: string
          id: string
          name: string
        }
        Insert: {
          challenge: string
          created_at?: string
          email: string
          id?: string
          name: string
        }
        Update: {
          challenge?: string
          created_at?: string
          email?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
      site_events: {
        Row: {
          created_at: string
          device: string | null
          event_name: string
          id: string
          path: string | null
          properties: Json
          referrer: string | null
          session_id: string
        }
        Insert: {
          created_at?: string
          device?: string | null
          event_name: string
          id?: string
          path?: string | null
          properties?: Json
          referrer?: string | null
          session_id: string
        }
        Update: {
          created_at?: string
          device?: string | null
          event_name?: string
          id?: string
          path?: string | null
          properties?: Json
          referrer?: string | null
          session_id?: string
        }
        Relationships: []
      }
      team_inquiries: {
        Row: {
          company_size: string
          created_at: string
          email: string
          form_id: string
          id: string
          name: string
          note: string | null
          programs: string[]
        }
        Insert: {
          company_size: string
          created_at?: string
          email: string
          form_id?: string
          id?: string
          name: string
          note?: string | null
          programs?: string[]
        }
        Update: {
          company_size?: string
          created_at?: string
          email?: string
          form_id?: string
          id?: string
          name?: string
          note?: string | null
          programs?: string[]
        }
        Relationships: []
      }
      waitlist_signups: {
        Row: {
          created_at: string
          email: string
          id: string
          interest: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          interest: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          interest?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      membership_board: { Args: never; Returns: Json }
      replay_student_notes:
        | {
            Args: never
            Returns: {
              created_at: string
              id: string
              note: string
              video_seconds: number
            }[]
          }
        | {
            Args: { p_replay_id: string }
            Returns: {
              created_at: string
              id: string
              note: string
              video_seconds: number
            }[]
          }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const

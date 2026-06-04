export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type LeadKind = "free_pack" | "camp_apply" | "general_interest";
export type LeadSource = "home" | "free" | "apply";
export type UserRole = "student" | "admin";

export interface Database {
  public: {
    Tables: {
      leads: {
        Row: {
          id: string;
          created_at: string;
          name: string;
          phone: string;
          email: string | null;
          city: string | null;
          identity: string;
          student_stage: string;
          interest: string | null;
          note: string | null;
          lead_kind: LeadKind;
          source: LeadSource;
          status: string;
        };
        Insert: {
          id?: string;
          created_at?: string;
          name: string;
          phone: string;
          email?: string | null;
          city?: string | null;
          identity: string;
          student_stage: string;
          interest?: string | null;
          note?: string | null;
          lead_kind: LeadKind;
          source: LeadSource;
          status?: string;
        };
        Update: {
          name?: string;
          phone?: string;
          email?: string | null;
          city?: string | null;
          identity?: string;
          student_stage?: string;
          interest?: string | null;
          note?: string | null;
          lead_kind?: LeadKind;
          source?: LeadSource;
          status?: string;
        };
        Relationships: [];
      };
      profiles: {
        Row: {
          id: string;
          created_at: string;
          updated_at: string;
          full_name: string | null;
          phone: string | null;
          role: UserRole;
        };
        Insert: {
          id: string;
          created_at?: string;
          updated_at?: string;
          full_name?: string | null;
          phone?: string | null;
          role?: UserRole;
        };
        Update: {
          updated_at?: string;
          full_name?: string | null;
          phone?: string | null;
          role?: UserRole;
        };
        Relationships: [];
      };
      courses: {
        Row: {
          id: string;
          created_at: string;
          title: string;
          summary: string | null;
          status: string;
          order_index: number;
        };
        Insert: {
          id?: string;
          created_at?: string;
          title: string;
          summary?: string | null;
          status?: string;
          order_index?: number;
        };
        Update: {
          title?: string;
          summary?: string | null;
          status?: string;
          order_index?: number;
        };
        Relationships: [];
      };
      lessons: {
        Row: {
          id: string;
          created_at: string;
          course_id: string;
          title: string;
          summary: string | null;
          order_index: number;
        };
        Insert: {
          id?: string;
          created_at?: string;
          course_id: string;
          title: string;
          summary?: string | null;
          order_index?: number;
        };
        Update: {
          course_id?: string;
          title?: string;
          summary?: string | null;
          order_index?: number;
        };
        Relationships: [
          {
            foreignKeyName: "lessons_course_id_fkey";
            columns: ["course_id"];
            isOneToOne: false;
            referencedRelation: "courses";
            referencedColumns: ["id"];
          },
        ];
      };
      enrollments: {
        Row: {
          id: string;
          created_at: string;
          user_id: string;
          course_id: string;
          status: string;
        };
        Insert: {
          id?: string;
          created_at?: string;
          user_id: string;
          course_id: string;
          status?: string;
        };
        Update: {
          user_id?: string;
          course_id?: string;
          status?: string;
        };
        Relationships: [
          {
            foreignKeyName: "enrollments_course_id_fkey";
            columns: ["course_id"];
            isOneToOne: false;
            referencedRelation: "courses";
            referencedColumns: ["id"];
          },
        ];
      };
      submissions: {
        Row: {
          id: string;
          created_at: string;
          updated_at: string;
          user_id: string;
          lesson_id: string;
          content: Json;
          status: string;
        };
        Insert: {
          id?: string;
          created_at?: string;
          updated_at?: string;
          user_id: string;
          lesson_id: string;
          content?: Json;
          status?: string;
        };
        Update: {
          updated_at?: string;
          content?: Json;
          status?: string;
        };
        Relationships: [
          {
            foreignKeyName: "submissions_lesson_id_fkey";
            columns: ["lesson_id"];
            isOneToOne: false;
            referencedRelation: "lessons";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}

export type LeadRow = Database["public"]["Tables"]["leads"]["Row"];
export type ProfileRow = Database["public"]["Tables"]["profiles"]["Row"];

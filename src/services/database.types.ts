export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      collections: {
        Row: {
          id: string
          user_id: string
          name: string
          description: string | null
          is_public: boolean
          color: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          description?: string | null
          is_public?: boolean
          color: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          description?: string | null
          is_public?: boolean
          color?: string
          created_at?: string
        }
      }
      collection_places: {
        Row: {
          id: string
          collection_id: string
          place_id: string
          added_at: string
          notes: string | null
        }
        Insert: {
          id?: string
          collection_id: string
          place_id: string
          added_at?: string
          notes?: string | null
        }
        Update: {
          id?: string
          collection_id?: string
          place_id?: string
          added_at?: string
          notes?: string | null
        }
      }
      groups: {
        Row: {
          id: string
          name: string
          description: string | null
          created_by: string
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          created_by: string
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          created_by?: string
          created_at?: string
        }
      }
      group_collections: {
        Row: {
          id: string
          group_id: string
          collection_id: string
          shared_at: string
        }
        Insert: {
          id?: string
          group_id: string
          collection_id: string
          shared_at?: string
        }
        Update: {
          id?: string
          group_id?: string
          collection_id?: string
          shared_at?: string
        }
      }
      group_members: {
        Row: {
          id: string
          group_id: string
          user_id: string
          role: string
          joined_at: string
        }
        Insert: {
          id?: string
          group_id: string
          user_id: string
          role?: string
          joined_at?: string
        }
        Update: {
          id?: string
          group_id?: string
          user_id?: string
          role?: string
          joined_at?: string
        }
      }
      places: {
        Row: {
          id: string
          name: string
          description: string | null
          latitude: number
          longitude: number
          address: string | null
          place_type: string | null
          rating: number | null
          image_url: string | null
          external_id: string | null
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          latitude: number
          longitude: number
          address?: string | null
          place_type?: string | null
          rating?: number | null
          image_url?: string | null
          external_id?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          latitude?: number
          longitude?: number
          address?: string | null
          place_type?: string | null
          rating?: number | null
          image_url?: string | null
          external_id?: string | null
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

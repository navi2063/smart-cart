// Supabase Database Types for SmartCart
// Matches supabase/schema.sql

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
      products: {
        Row: {
          id: string
          name: string
          brand: string
          category: string
          image: string | null
          rating: number
          review_count: number
          description: string | null
          features: string[]
          is_featured: boolean
          is_trending: boolean
          prices: Json
          price_history: Json
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          brand: string
          category: string
          image?: string | null
          rating?: number
          review_count?: number
          description?: string | null
          features?: string[]
          is_featured?: boolean
          is_trending?: boolean
          prices?: Json
          price_history?: Json
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          brand?: string
          category?: string
          image?: string | null
          rating?: number
          review_count?: number
          description?: string | null
          features?: string[]
          is_featured?: boolean
          is_trending?: boolean
          prices?: Json
          price_history?: Json
          created_at?: string
        }
        Relationships: []
      }
      user_profiles: {
        Row: {
          id: string
          name: string | null
          total_savings: number
          joined_at: string
        }
        Insert: {
          id: string
          name?: string | null
          total_savings?: number
          joined_at?: string
        }
        Update: {
          id?: string
          name?: string | null
          total_savings?: number
          joined_at?: string
        }
        Relationships: []
      }
      user_wishlist: {
        Row: {
          id: string
          user_id: string
          product_id: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          product_id: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          product_id?: string
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_wishlist_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_wishlist_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          }
        ]
      }
      price_alerts: {
        Row: {
          id: string
          user_id: string
          product_id: string
          target_price: number
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          product_id: string
          target_price: number
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          product_id?: string
          target_price?: number
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "price_alerts_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "price_alerts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          }
        ]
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


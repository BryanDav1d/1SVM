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
      users: {
        Row: {
          id: string
          email: string
          nombre: string
          rol: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          email: string
          nombre: string
          rol?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          nombre?: string
          rol?: string
          created_at?: string
          updated_at?: string
        }
      }
      experiments: {
        Row: {
          id: string
          nombre: string
          descripcion: string | null
          fecha: string
          imagen: string | null
          usuario_id: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          nombre: string
          descripcion?: string | null
          fecha: string
          imagen?: string | null
          usuario_id: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          nombre?: string
          descripcion?: string | null
          fecha?: string
          imagen?: string | null
          usuario_id?: string
          created_at?: string
          updated_at?: string
        }
      }
      inventory: {
        Row: {
          id: string
          nombre: string
          lote: string | null
          cantidad: number
          unidad: string
          caducidad: string | null
          proveedor: string | null
          ubicacion: string | null
          usuario_id: string
          imagen: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          nombre: string
          lote?: string | null
          cantidad: number
          unidad: string
          caducidad?: string | null
          proveedor?: string | null
          ubicacion?: string | null
          usuario_id: string
          imagen?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          nombre?: string
          lote?: string | null
          cantidad?: number
          unidad?: string
          caducidad?: string | null
          proveedor?: string | null
          ubicacion?: string | null
          usuario_id?: string
          imagen?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      alerts: {
        Row: {
          id: string
          tipo: string
          mensaje: string
          fecha: string
          leida: boolean
          usuario_id: string
          created_at: string
        }
        Insert: {
          id?: string
          tipo: string
          mensaje: string
          fecha: string
          leida?: boolean
          usuario_id: string
          created_at?: string
        }
        Update: {
          id?: string
          tipo?: string
          mensaje?: string
          fecha?: string
          leida?: boolean
          usuario_id?: string
          created_at?: string
        }
      }
      formulas: {
        Row: {
          id: string
          nombre: string
          expresion: string
          categoria: string
          usuario_id: string | null
          created_at: string
        }
        Insert: {
          id?: string
          nombre: string
          expresion: string
          categoria: string
          usuario_id?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          nombre?: string
          expresion?: string
          categoria?: string
          usuario_id?: string | null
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
  }
}

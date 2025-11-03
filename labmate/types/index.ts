export interface User {
  id: string;
  email: string;
  nombre: string;
  rol: string;
}

export interface Experiment {
  id: string;
  nombre: string;
  descripcion: string | null;
  fecha: string;
  imagen: string | null;
  usuario_id: string;
  created_at: string;
  updated_at: string;
}

export interface InventoryItem {
  id: string;
  nombre: string;
  lote: string | null;
  cantidad: number;
  unidad: string;
  caducidad: string | null;
  proveedor: string | null;
  ubicacion: string | null;
  usuario_id: string;
  imagen: string | null;
  created_at: string;
  updated_at: string;
}

export interface Alert {
  id: string;
  tipo: 'caducidad' | 'stock_bajo' | 'info';
  mensaje: string;
  fecha: string;
  leida: boolean;
  usuario_id: string;
  created_at: string;
}

export interface Formula {
  id: string;
  nombre: string;
  expresion: string;
  categoria: string;
  usuario_id: string | null;
  created_at: string;
}

export interface OCRResult {
  text: string;
  confidence: number;
  fields?: {
    nombre?: string;
    lote?: string;
    caducidad?: string;
    cantidad?: string;
    proveedor?: string;
  };
}

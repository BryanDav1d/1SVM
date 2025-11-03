import type { Database } from './database';

export type User = Database['public']['Tables']['users']['Row'];
export type Experiment = Database['public']['Tables']['experiments']['Row'];
export type InventoryItem = Database['public']['Tables']['inventory']['Row'];
export type Alert = Database['public']['Tables']['alerts']['Row'];
export type Formula = Database['public']['Tables']['formulas']['Row'];

export type NewExperiment = Database['public']['Tables']['experiments']['Insert'];
export type NewInventoryItem = Database['public']['Tables']['inventory']['Insert'];
export type NewAlert = Database['public']['Tables']['alerts']['Insert'];
export type NewFormula = Database['public']['Tables']['formulas']['Insert'];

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

export interface CalculatorFormula {
  id: string;
  name: string;
  description: string;
  formula: string;
  variables: string[];
  category: 'dilution' | 'concentration' | 'conversion' | 'other';
}

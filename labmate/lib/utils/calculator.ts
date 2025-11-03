import { evaluate, unit, Unit } from 'mathjs';
import type { CalculatorFormula } from '@/types';

export const predefinedFormulas: CalculatorFormula[] = [
  {
    id: 'c1v1c2v2',
    name: 'Dilución (C1V1 = C2V2)',
    description: 'Calcula volúmenes y concentraciones para diluciones',
    formula: 'C1 * V1 = C2 * V2',
    variables: ['C1', 'V1', 'C2', 'V2'],
    category: 'dilution',
  },
  {
    id: 'molaridad',
    name: 'Molaridad',
    description: 'Calcula la molaridad de una solución',
    formula: 'M = n / V',
    variables: ['M', 'n', 'V'],
    category: 'concentration',
  },
  {
    id: 'masa_molar',
    name: 'Masa Molar',
    description: 'Calcula moles a partir de masa y masa molar',
    formula: 'n = m / MM',
    variables: ['n', 'm', 'MM'],
    category: 'concentration',
  },
  {
    id: 'densidad',
    name: 'Densidad',
    description: 'Calcula densidad, masa o volumen',
    formula: 'd = m / V',
    variables: ['d', 'm', 'V'],
    category: 'other',
  },
];

export function calculateDilution(params: {
  C1?: number;
  V1?: number;
  C2?: number;
  V2?: number;
}): number | null {
  const { C1, V1, C2, V2 } = params;

  if (C1 !== undefined && V1 !== undefined && C2 !== undefined) {
    return (C1 * V1) / C2;
  }
  
  if (C1 !== undefined && V1 !== undefined && V2 !== undefined) {
    return (C1 * V1) / V2;
  }
  
  if (C1 !== undefined && C2 !== undefined && V2 !== undefined) {
    return (C2 * V2) / C1;
  }
  
  if (V1 !== undefined && C2 !== undefined && V2 !== undefined) {
    return (C2 * V2) / V1;
  }

  return null;
}

export function calculateMolarity(params: {
  M?: number;
  n?: number;
  V?: number;
}): number | null {
  const { M, n, V } = params;

  if (n !== undefined && V !== undefined) {
    return n / V;
  }
  
  if (M !== undefined && V !== undefined) {
    return M * V;
  }
  
  if (M !== undefined && n !== undefined) {
    return n / M;
  }

  return null;
}

export function calculateMoles(params: {
  n?: number;
  m?: number;
  MM?: number;
}): number | null {
  const { n, m, MM } = params;

  if (m !== undefined && MM !== undefined) {
    return m / MM;
  }
  
  if (n !== undefined && MM !== undefined) {
    return n * MM;
  }
  
  if (n !== undefined && m !== undefined) {
    return m / n;
  }

  return null;
}

export function convertUnits(value: number, fromUnit: string, toUnit: string): number {
  try {
    const quantity = unit(value, fromUnit);
    const converted = quantity.to(toUnit);
    return converted.toNumber();
  } catch (error) {
    throw new Error(`No se puede convertir de ${fromUnit} a ${toUnit}`);
  }
}

export function convertTemperature(value: number, from: 'C' | 'F' | 'K', to: 'C' | 'F' | 'K'): number {
  let celsius: number;

  switch (from) {
    case 'C':
      celsius = value;
      break;
    case 'F':
      celsius = (value - 32) * 5 / 9;
      break;
    case 'K':
      celsius = value - 273.15;
      break;
  }

  switch (to) {
    case 'C':
      return celsius;
    case 'F':
      return (celsius * 9 / 5) + 32;
    case 'K':
      return celsius + 273.15;
  }
}

export function calculatePH(concentration: number, isAcid: boolean = true): number {
  if (isAcid) {
    return -Math.log10(concentration);
  } else {
    const pOH = -Math.log10(concentration);
    return 14 - pOH;
  }
}

export function evaluateExpression(expression: string): number {
  try {
    const result = evaluate(expression);
    return typeof result === 'number' ? result : parseFloat(result.toString());
  } catch (error) {
    throw new Error('Expresión matemática inválida');
  }
}

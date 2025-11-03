import { evaluate } from 'mathjs';

// Fórmulas comunes de laboratorio

export interface CalculatorResult {
  result: number | string;
  formula: string;
  unit?: string;
}

// C1V1 = C2V2 (Diluciones)
export function calculateDilution(
  c1: number,
  v1: number | null,
  c2: number | null,
  v2: number | null
): CalculatorResult {
  if (v1 === null && c2 !== null && v2 !== null) {
    // Calcular V1
    const result = (c2 * v2) / c1;
    return {
      result: parseFloat(result.toFixed(4)),
      formula: `V1 = (C2 × V2) / C1 = (${c2} × ${v2}) / ${c1}`,
      unit: 'mL',
    };
  } else if (c2 === null && v1 !== null && v2 !== null) {
    // Calcular C2
    const result = (c1 * v1) / v2;
    return {
      result: parseFloat(result.toFixed(4)),
      formula: `C2 = (C1 × V1) / V2 = (${c1} × ${v1}) / ${v2}`,
      unit: 'M',
    };
  } else if (v2 === null && v1 !== null && c2 !== null) {
    // Calcular V2
    const result = (c1 * v1) / c2;
    return {
      result: parseFloat(result.toFixed(4)),
      formula: `V2 = (C1 × V1) / C2 = (${c1} × ${v1}) / ${c2}`,
      unit: 'mL',
    };
  }
  throw new Error('Debe proporcionar exactamente 3 valores para calcular el cuarto');
}

// Masa Molar
export function calculateMolarMass(formula: string): CalculatorResult {
  const atomicMasses: { [key: string]: number } = {
    H: 1.008, C: 12.011, N: 14.007, O: 15.999, P: 30.974,
    S: 32.06, Cl: 35.45, Na: 22.99, K: 39.098, Ca: 40.078,
    Mg: 24.305, Fe: 55.845, Zn: 65.38, Cu: 63.546, Br: 79.904,
  };

  let mass = 0;
  const pattern = /([A-Z][a-z]?)(\d*)/g;
  let match;

  while ((match = pattern.exec(formula)) !== null) {
    const element = match[1];
    const count = match[2] ? parseInt(match[2]) : 1;
    
    if (atomicMasses[element]) {
      mass += atomicMasses[element] * count;
    } else {
      throw new Error(`Elemento desconocido: ${element}`);
    }
  }

  return {
    result: parseFloat(mass.toFixed(3)),
    formula: `Masa molar de ${formula}`,
    unit: 'g/mol',
  };
}

// Concentración Molar
export function calculateMolarity(
  moles: number | null,
  mass: number | null,
  molarMass: number | null,
  volume: number
): CalculatorResult {
  let molesValue: number;

  if (moles !== null) {
    molesValue = moles;
  } else if (mass !== null && molarMass !== null) {
    molesValue = mass / molarMass;
  } else {
    throw new Error('Debe proporcionar moles o (masa y masa molar)');
  }

  const molarity = molesValue / (volume / 1000); // Convertir mL a L

  return {
    result: parseFloat(molarity.toFixed(4)),
    formula: `M = n / V = ${molesValue.toFixed(4)} / ${(volume / 1000).toFixed(3)}`,
    unit: 'M',
  };
}

// Conversión de temperatura
export function convertTemperature(
  value: number,
  from: 'C' | 'F' | 'K',
  to: 'C' | 'F' | 'K'
): CalculatorResult {
  let celsius: number;

  // Convertir a Celsius primero
  switch (from) {
    case 'C':
      celsius = value;
      break;
    case 'F':
      celsius = (value - 32) * (5 / 9);
      break;
    case 'K':
      celsius = value - 273.15;
      break;
  }

  // Convertir de Celsius al destino
  let result: number;
  switch (to) {
    case 'C':
      result = celsius;
      break;
    case 'F':
      result = celsius * (9 / 5) + 32;
      break;
    case 'K':
      result = celsius + 273.15;
      break;
  }

  return {
    result: parseFloat(result.toFixed(2)),
    formula: `${value}°${from} = ${result.toFixed(2)}°${to}`,
    unit: `°${to}`,
  };
}

// Cálculo de pH
export function calculatePH(concentration: number, isAcid: boolean = true): CalculatorResult {
  const pH = isAcid ? -Math.log10(concentration) : 14 + Math.log10(concentration);

  return {
    result: parseFloat(pH.toFixed(2)),
    formula: isAcid ? `pH = -log[H+] = -log(${concentration})` : `pH = 14 + log[OH-]`,
    unit: 'pH',
  };
}

// Conversión de unidades de volumen
export function convertVolume(
  value: number,
  from: 'mL' | 'L' | 'µL',
  to: 'mL' | 'L' | 'µL'
): CalculatorResult {
  const toML: { [key: string]: number } = {
    'µL': 0.001,
    'mL': 1,
    'L': 1000,
  };

  const valueInML = value * toML[from];
  const result = valueInML / toML[to];

  return {
    result: parseFloat(result.toFixed(6)),
    formula: `${value} ${from} = ${result.toFixed(6)} ${to}`,
    unit: to,
  };
}

// Conversión de unidades de masa
export function convertMass(
  value: number,
  from: 'µg' | 'mg' | 'g' | 'kg',
  to: 'µg' | 'mg' | 'g' | 'kg'
): CalculatorResult {
  const toGrams: { [key: string]: number } = {
    'µg': 0.000001,
    'mg': 0.001,
    'g': 1,
    'kg': 1000,
  };

  const valueInGrams = value * toGrams[from];
  const result = valueInGrams / toGrams[to];

  return {
    result: parseFloat(result.toFixed(6)),
    formula: `${value} ${from} = ${result.toFixed(6)} ${to}`,
    unit: to,
  };
}

// Evaluador de expresiones matemáticas
export function evaluateExpression(expression: string): CalculatorResult {
  try {
    const result = evaluate(expression);
    return {
      result: typeof result === 'number' ? parseFloat(result.toFixed(6)) : result,
      formula: expression,
    };
  } catch (error) {
    throw new Error('Expresión matemática inválida');
  }
}

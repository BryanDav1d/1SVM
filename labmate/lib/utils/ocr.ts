import Tesseract from 'tesseract.js';
import { OCRResult } from '@/types';

export async function processImage(imageFile: File): Promise<OCRResult> {
  try {
    const result = await Tesseract.recognize(imageFile, 'spa', {
      logger: (m) => console.log(m),
    });

    const text = result.data.text;
    const confidence = result.data.confidence;

    // Extraer campos comunes de etiquetas de reactivos
    const fields = extractFields(text);

    return {
      text,
      confidence,
      fields,
    };
  } catch (error) {
    console.error('Error en OCR:', error);
    throw new Error('Error al procesar la imagen');
  }
}

function extractFields(text: string) {
  const fields: OCRResult['fields'] = {};

  // Patrones comunes en etiquetas de reactivos
  const patterns = {
    lote: /(?:lote|lot|batch)[:\s]+([A-Z0-9-]+)/i,
    caducidad: /(?:exp|caducidad|vencimiento|expiry)[:\s]+(\d{2}[-/]\d{2}[-/]\d{2,4})/i,
    cantidad: /(\d+(?:\.\d+)?)\s*(ml|l|g|kg|mg|µg|ul)/i,
    proveedor: /(?:fabricante|manufacturer|proveedor)[:\s]+([A-Za-z\s]+)/i,
  };

  // Extraer nombre (primera línea significativa)
  const lines = text.split('\n').filter(line => line.trim().length > 2);
  if (lines.length > 0) {
    fields.nombre = lines[0].trim();
  }

  // Extraer otros campos usando patrones
  for (const [key, pattern] of Object.entries(patterns)) {
    const match = text.match(pattern);
    if (match) {
      fields[key as keyof typeof fields] = match[1].trim();
    }
  }

  return fields;
}

export async function captureFromCamera(): Promise<File> {
  return new Promise((resolve, reject) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.capture = 'environment';

    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        resolve(file);
      } else {
        reject(new Error('No se seleccionó ninguna imagen'));
      }
    };

    input.click();
  });
}

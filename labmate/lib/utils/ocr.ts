import { createWorker } from 'tesseract.js';
import type { OCRResult } from '@/types';

export async function extractTextFromImage(imageFile: File): Promise<OCRResult> {
  const worker = await createWorker('spa');
  
  try {
    const { data } = await worker.recognize(imageFile);
    const text = data.text;
    const confidence = data.confidence;

    const fields = parseChemicalLabel(text);

    return {
      text,
      confidence,
      fields,
    };
  } finally {
    await worker.terminate();
  }
}

function parseChemicalLabel(text: string): OCRResult['fields'] {
  const fields: OCRResult['fields'] = {};

  const nombreMatch = text.match(/(?:nombre|name|producto|product)[:\s]+([^\n]+)/i);
  if (nombreMatch) {
    fields.nombre = nombreMatch[1].trim();
  }

  const loteMatch = text.match(/(?:lote|lot|batch)[:\s#]+([A-Z0-9-]+)/i);
  if (loteMatch) {
    fields.lote = loteMatch[1].trim();
  }

  const caducidadMatch = text.match(/(?:exp|caducidad|expiry|vencimiento)[:\s]+(\d{1,2}[-/]\d{1,2}[-/]\d{2,4})/i);
  if (caducidadMatch) {
    fields.caducidad = caducidadMatch[1].trim();
  }

  const cantidadMatch = text.match(/(\d+(?:\.\d+)?)\s*(ml|l|g|kg|mg|µg|ul)/i);
  if (cantidadMatch) {
    fields.cantidad = cantidadMatch[0].trim();
  }

  const proveedorMatch = text.match(/(?:fabricante|manufacturer|proveedor|supplier)[:\s]+([^\n]+)/i);
  if (proveedorMatch) {
    fields.proveedor = proveedorMatch[1].trim();
  }

  return fields;
}

export function validateImageFile(file: File): { valid: boolean; error?: string } {
  const validTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'];
  const maxSize = 10 * 1024 * 1024; // 10MB

  if (!validTypes.includes(file.type)) {
    return {
      valid: false,
      error: 'Formato de imagen no válido. Use JPG, PNG o WEBP.',
    };
  }

  if (file.size > maxSize) {
    return {
      valid: false,
      error: 'La imagen es demasiado grande. Máximo 10MB.',
    };
  }

  return { valid: true };
}

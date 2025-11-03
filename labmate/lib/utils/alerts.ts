import { differenceInDays, parseISO } from 'date-fns';
import type { InventoryItem, Alert } from '@/types';

export function checkExpirationAlerts(items: InventoryItem[]): Alert[] {
  const alerts: Alert[] = [];
  const today = new Date();

  items.forEach((item) => {
    if (!item.caducidad) return;

    const expirationDate = parseISO(item.caducidad);
    const daysUntilExpiration = differenceInDays(expirationDate, today);

    if (daysUntilExpiration <= 0) {
      alerts.push({
        id: `exp-${item.id}`,
        tipo: 'caducidad',
        mensaje: `⚠️ El reactivo "${item.nombre}" ha caducado`,
        fecha: today.toISOString(),
        leida: false,
        usuario_id: item.usuario_id,
        item_id: item.id,
        created_at: today.toISOString(),
      });
    } else if (daysUntilExpiration <= 7) {
      alerts.push({
        id: `exp-${item.id}`,
        tipo: 'caducidad',
        mensaje: `⚠️ El reactivo "${item.nombre}" caduca en ${daysUntilExpiration} días`,
        fecha: today.toISOString(),
        leida: false,
        usuario_id: item.usuario_id,
        item_id: item.id,
        created_at: today.toISOString(),
      });
    } else if (daysUntilExpiration <= 30) {
      alerts.push({
        id: `exp-${item.id}`,
        tipo: 'caducidad',
        mensaje: `ℹ️ El reactivo "${item.nombre}" caduca en ${daysUntilExpiration} días`,
        fecha: today.toISOString(),
        leida: false,
        usuario_id: item.usuario_id,
        item_id: item.id,
        created_at: today.toISOString(),
      });
    }
  });

  return alerts;
}

export function checkStockAlerts(items: InventoryItem[]): Alert[] {
  const alerts: Alert[] = [];
  const today = new Date();

  items.forEach((item) => {
    if (item.cantidad <= item.stock_minimo) {
      const severity = item.cantidad === 0 ? '🔴' : '⚠️';
      alerts.push({
        id: `stock-${item.id}`,
        tipo: 'stock_bajo',
        mensaje: `${severity} Stock bajo de "${item.nombre}": ${item.cantidad} ${item.unidad}`,
        fecha: today.toISOString(),
        leida: false,
        usuario_id: item.usuario_id,
        item_id: item.id,
        created_at: today.toISOString(),
      });
    }
  });

  return alerts;
}

export function generateAllAlerts(items: InventoryItem[]): Alert[] {
  const expirationAlerts = checkExpirationAlerts(items);
  const stockAlerts = checkStockAlerts(items);
  return [...expirationAlerts, ...stockAlerts];
}

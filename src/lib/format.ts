import type { Currency } from '../types/hospitality.ts';

export function formatMoney(amountEtb: number, amountUsd: number, currency: Currency): string {
  if (currency === 'USD') {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(amountUsd);
  }
  return `ETB ${new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
  }).format(Math.round(amountEtb))}`;
}

export function calculateNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 1;
  const start = new Date(`${checkIn}T00:00:00`);
  const end = new Date(`${checkOut}T00:00:00`);
  const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return Number.isFinite(diff) && diff > 0 ? diff : 1;
}

export function getDefaultDates(): { checkIn: string; checkOut: string } {
  const today = new Date();
  const inDate = new Date(today);
  inDate.setDate(today.getDate() + 3);
  const outDate = new Date(today);
  outDate.setDate(today.getDate() + 6);
  const fmt = (d: Date) => d.toISOString().split('T')[0];
  return { checkIn: fmt(inDate), checkOut: fmt(outDate) };
}

export function generateCode(prefix: string): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${num}`;
}

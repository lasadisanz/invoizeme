import { LineItem, TaxMode } from '@/types/invoice';

export interface InvoiceTotals {
  subtotal: number;
  taxTotal: number;
  total: number;
}

export function calculateTotals(
  lineItems: LineItem[],
  taxMode: TaxMode
): InvoiceTotals {
  let subtotal = 0;
  let taxTotal = 0;

  for (const item of lineItems) {
    const lineTotal = item.quantity * item.unitPrice;

    if (taxMode === 'none' || item.taxRate === 0) {
      subtotal += lineTotal;
    } else if (taxMode === 'inclusive') {
      // Unit price already includes tax — back it out
      const tax = lineTotal - lineTotal / (1 + item.taxRate / 100);
      subtotal += lineTotal - tax;
      taxTotal += tax;
    } else {
      // exclusive: tax added on top
      subtotal += lineTotal;
      taxTotal += lineTotal * (item.taxRate / 100);
    }
  }

  const round = (n: number) => Math.round(n * 100) / 100;
  const sub = round(subtotal);
  const tax = round(taxTotal);
  return { subtotal: sub, taxTotal: tax, total: round(sub + tax) };
}
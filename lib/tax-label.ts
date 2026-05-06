import { Invoice } from '@/types/invoice';

export function getTaxLabel(invoice: Invoice): string {
  if (invoice.taxTotal === 0) return '';

  // Get unique tax rates that are actually applied
  const rates = Array.from(
    new Set(
      invoice.lineItems
        .filter((item) => item.taxRate > 0)
        .map((item) => item.taxRate)
    )
  );

  // Tax name varies by region
  let name: string;
  switch (invoice.currency) {
    case 'NZD':
    case 'AUD':
      name = 'GST';
      break;
    case 'GBP':
      name = 'VAT';
      break;
    case 'USD':
      name = 'Sales tax';
      break;
    default:
      name = 'Tax';
  }

  // Single rate: show it inline. Mixed rates: just show name.
  return rates.length === 1 ? `${name} (${rates[0]}%)` : name;
}
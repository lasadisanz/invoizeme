import { Invoice } from '@/types/invoice';
import { getTaxLabel } from '@/lib/tax-label';

interface Props {
  invoice: Invoice;
}

const currencySymbol: Record<string, string> = {
  NZD: 'NZ$',
  AUD: 'A$',
  GBP: '£',
  USD: '$',
};

function formatMoney(amount: number, currency: string): string {
  const symbol = currencySymbol[currency] ?? '$';
  return `${symbol}${amount.toLocaleString('en-NZ', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-NZ', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function StripeFlow({ invoice }: Props) {
  return (
    <div className="bg-white text-ink max-w-3xl mx-auto p-12 shadow-lg rounded-sm print:max-w-none print:shadow-none print:rounded-none print:p-10 print:mx-0">
      <div className="-mx-12 -mt-12 mb-10 h-[3px] bg-clay" />

      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-8 mb-12">
        <div className="min-w-0">
          {invoice.business.logoUrl && (
            <img
              src={invoice.business.logoUrl}
              alt={`${invoice.business.name} logo`}
              className="h-12 max-w-32 object-contain mb-4"
            />
          )}
          <h1 className="font-display font-bold text-2xl tracking-tight">
            {invoice.business.name}
          </h1>
          <div className="mt-2 space-y-0.5 text-sm text-ink-soft">
            {invoice.business.address && (
              <div className="whitespace-pre-line">{invoice.business.address}</div>
            )}
            {invoice.business.email && <div>{invoice.business.email}</div>}
            {invoice.business.phone && <div>{invoice.business.phone}</div>}
          </div>
        </div>
        <div className="text-right shrink-0">
          <div className="text-[10px] uppercase tracking-widest text-ink-soft">
            INVOICE
          </div>
          <div className="font-display font-bold text-3xl tracking-tight mt-1">
            {invoice.invoiceNumber}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 mb-12 text-sm">
        <div>
          <div className="text-[10px] uppercase tracking-widest text-ink-faint mb-2">
            Bill to
          </div>
          <div className="font-medium text-ink">{invoice.client.name}</div>
          {invoice.client.address && (
            <div className="text-ink-soft whitespace-pre-line mt-1">
              {invoice.client.address}
            </div>
          )}
          {invoice.client.email && (
            <div className="text-ink-soft mt-1">{invoice.client.email}</div>
          )}
        </div>
        <div className="sm:text-right">
          <div className="text-[10px] uppercase tracking-widest text-ink-faint mb-2">
            Dates
          </div>
          <div className="space-y-1 text-ink-soft">
            <div>
              <span className="text-ink-faint">Issue </span>
              {formatDate(invoice.issueDate)}
            </div>
            {invoice.dueDate && (
              <div>
                <span className="text-ink-faint">Due </span>
                {formatDate(invoice.dueDate)}
              </div>
            )}
          </div>
        </div>
      </div>

      <table className="w-full mb-12 border-t border-b border-edge">
        <thead>
          <tr className="text-left text-[10px] uppercase tracking-widest text-ink-faint">
            <th className="py-5 pr-4 font-medium">Description</th>
            <th className="py-5 text-right w-16 font-medium">Qty</th>
            <th className="py-5 text-right w-28 font-medium">Unit</th>
            <th className="py-5 text-right w-28 font-medium">Amount</th>
          </tr>
        </thead>
        <tbody>
          {invoice.lineItems.map((item) => (
            <tr key={item.id}>
              <td className="py-5 pr-4 text-sm">{item.description}</td>
              <td className="py-5 text-right text-sm text-ink-soft">
                {item.quantity}
              </td>
              <td className="py-5 text-right text-sm text-ink-soft">
                {formatMoney(item.unitPrice, invoice.currency)}
              </td>
              <td className="py-5 text-right text-sm font-medium">
                {formatMoney(item.quantity * item.unitPrice, invoice.currency)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex justify-end mb-10">
        <div className="w-full max-w-xs text-sm space-y-2 text-ink-soft">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span className="text-ink">
              {formatMoney(invoice.subtotal, invoice.currency)}
            </span>
          </div>
          {invoice.taxTotal > 0 && (
            <div className="flex justify-between">
              <span>{getTaxLabel(invoice)}</span>
              <span className="text-ink">
                {formatMoney(invoice.taxTotal, invoice.currency)}
              </span>
            </div>
          )}
          <div className="flex justify-between items-baseline border-t border-clay pt-3 mt-1 text-base font-semibold text-ink">
            <span>Total</span>
            <span className="font-display">
              {formatMoney(invoice.total, invoice.currency)}
            </span>
          </div>
        </div>
      </div>

      {(invoice.notes || invoice.paymentTerms) && (
        <div className="border-t border-edge pt-8 space-y-4 text-sm text-ink-soft">
          {invoice.notes && (
            <div>
              <div className="text-[10px] uppercase tracking-widest text-ink-faint mb-1">
                Notes
              </div>
              <div className="text-ink">{invoice.notes}</div>
            </div>
          )}
          {invoice.paymentTerms && (
            <div>
              <div className="text-[10px] uppercase tracking-widest text-ink-faint mb-1">
                Payment terms
              </div>
              <div className="text-ink">{invoice.paymentTerms}</div>
            </div>
          )}
        </div>
      )}

      {invoice.business.taxId && (
        <div className="text-xs text-ink-faint mt-10 text-center">
          {invoice.business.taxIdLabel ?? 'Tax ID'}: {invoice.business.taxId}
        </div>
      )}
    </div>
  );
}

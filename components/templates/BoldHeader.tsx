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

export function BoldHeader({ invoice }: Props) {
  return (
    <div className="bg-white text-ink max-w-3xl mx-auto p-12 shadow-lg rounded-sm print:max-w-none print:shadow-none print:rounded-none print:p-10 print:mx-0">
      <div className="-mx-12 -mt-12 px-12 py-10 mb-10 bg-clay text-cream">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-8">
          <div className="flex flex-col sm:flex-row gap-6 items-start min-w-0">
            {invoice.business.logoUrl && (
              <div className="shrink-0 bg-white p-3 rounded-sm">
                <img
                  src={invoice.business.logoUrl}
                  alt={`${invoice.business.name} logo`}
                  className="h-14 w-auto max-w-[180px] object-contain"
                />
              </div>
            )}
            <div className="min-w-0">
              <h1 className="text-3xl font-bold tracking-tight leading-tight">
                {invoice.business.name}
              </h1>
              <div className="mt-3 space-y-1 text-sm text-cream/80">
                {invoice.business.address && (
                  <div className="whitespace-pre-line">{invoice.business.address}</div>
                )}
                {invoice.business.email && <div>{invoice.business.email}</div>}
                {invoice.business.phone && <div>{invoice.business.phone}</div>}
              </div>
            </div>
          </div>
          <div className="shrink-0 text-right sm:pt-1">
            <div className="text-xs uppercase tracking-widest text-cream/80">
              Invoice
            </div>
            <div className="text-2xl font-bold mt-1">{invoice.invoiceNumber}</div>
          </div>
        </div>
      </div>

      <div className="mb-10 text-sm">
        <div className="text-xs text-ink-soft uppercase tracking-widest mb-2">
          Issue / due
        </div>
        <div className="space-y-1">
          <div>
            <span className="text-ink-soft">Issue: </span>
            {formatDate(invoice.issueDate)}
          </div>
          {invoice.dueDate && (
            <div>
              <span className="text-ink-soft">Due: </span>
              {formatDate(invoice.dueDate)}
            </div>
          )}
        </div>
      </div>

      <div className="mb-10">
        <div className="text-xs font-bold uppercase tracking-widest text-ink mb-2">
          Bill to
        </div>
        <div className="font-semibold text-lg">{invoice.client.name}</div>
        {invoice.client.address && (
          <div className="text-sm text-ink-soft whitespace-pre-line mt-1">
            {invoice.client.address}
          </div>
        )}
        {invoice.client.email && (
          <div className="text-sm text-ink-soft mt-1">{invoice.client.email}</div>
        )}
      </div>

      <table className="w-full mb-10 border-separate border-spacing-y-1">
        <thead>
          <tr className="text-left text-xs uppercase tracking-widest text-ink-soft">
            <th className="pb-3 font-medium pr-4">Description</th>
            <th className="pb-3 font-medium text-right w-16">Qty</th>
            <th className="pb-3 font-medium text-right w-28">Unit</th>
            <th className="pb-3 font-medium text-right w-28">Total</th>
          </tr>
        </thead>
        <tbody>
          {invoice.lineItems.map((item) => (
            <tr
              key={item.id}
              className="bg-cream-dark/60 hover:bg-cream-dark transition-colors"
            >
              <td className="py-3 px-3 rounded-l-sm text-sm">{item.description}</td>
              <td className="py-3 px-2 text-sm text-right">{item.quantity}</td>
              <td className="py-3 px-2 text-sm text-right">
                {formatMoney(item.unitPrice, invoice.currency)}
              </td>
              <td className="py-3 px-3 rounded-r-sm text-sm text-right font-medium">
                {formatMoney(item.quantity * item.unitPrice, invoice.currency)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex justify-end mb-10">
        <div className="w-full max-w-sm text-sm space-y-2">
          <div className="flex justify-between py-1">
            <span className="text-ink-soft">Subtotal</span>
            <span>{formatMoney(invoice.subtotal, invoice.currency)}</span>
          </div>
          {invoice.taxTotal > 0 && (
            <div className="flex justify-between py-1">
              <span className="text-ink-soft">{getTaxLabel(invoice)}</span>
              <span>{formatMoney(invoice.taxTotal, invoice.currency)}</span>
            </div>
          )}
          <div className="flex justify-between items-center bg-clay text-cream px-4 py-3 rounded-sm font-semibold text-base mt-2">
            <span>Total</span>
            <span>{formatMoney(invoice.total, invoice.currency)}</span>
          </div>
        </div>
      </div>

      {(invoice.notes || invoice.paymentTerms) && (
        <div className="border-t border-edge pt-6 space-y-4 text-sm">
          {invoice.notes && (
            <div>
              <div className="text-xs uppercase tracking-widest text-ink-soft mb-1">
                Notes
              </div>
              <div>{invoice.notes}</div>
            </div>
          )}
          {invoice.paymentTerms && (
            <div>
              <div className="text-xs uppercase tracking-widest text-ink-soft mb-1">
                Payment terms
              </div>
              <div>{invoice.paymentTerms}</div>
            </div>
          )}
        </div>
      )}

      {invoice.business.taxId && (
        <div className="text-xs text-ink-soft mt-10 text-center">
          {invoice.business.taxIdLabel ?? 'Tax ID'}: {invoice.business.taxId}
        </div>
      )}
    </div>
  );
}

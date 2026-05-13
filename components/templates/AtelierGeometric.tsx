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

export function AtelierGeometric({ invoice }: Props) {
  return (
    <div className="bg-white text-ink max-w-3xl mx-auto p-12 shadow-lg rounded-sm print:max-w-none print:shadow-none print:rounded-none print:p-10 print:mx-0">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-6">
        <div className="flex gap-5 min-w-0 flex-1">
          <div className="w-[100px] h-[100px] shrink-0 bg-clay flex items-center justify-center p-2">
            {invoice.business.logoUrl ? (
              <img
                src={invoice.business.logoUrl}
                alt={`${invoice.business.name} logo`}
                className="max-w-full max-h-full object-contain"
              />
            ) : null}
          </div>
          <div className="min-w-0 pt-1">
            <h1 className="font-display font-black text-3xl tracking-tight leading-none">
              {invoice.business.name}
            </h1>
            <div className="mt-3 space-y-0.5 text-sm text-ink-soft">
              {invoice.business.address && (
                <div className="whitespace-pre-line">{invoice.business.address}</div>
              )}
              {invoice.business.email && <div>{invoice.business.email}</div>}
              {invoice.business.phone && <div>{invoice.business.phone}</div>}
            </div>
          </div>
        </div>
        <div className="font-display font-black text-5xl sm:text-6xl text-ink leading-[0.85] tracking-tighter shrink-0 lg:text-right lg:max-w-[45%] break-all">
          {invoice.invoiceNumber}
        </div>
      </div>

      <div className="h-[4px] bg-ink mb-10" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 mb-12 text-sm">
        <div>
          <div className="inline-block min-w-[4rem]">
            <div className="text-xs font-display font-bold uppercase tracking-widest text-ink">
              To
            </div>
            <div className="h-0.5 bg-clay mt-1" />
          </div>
          <div className="mt-3 font-semibold text-base">{invoice.client.name}</div>
          {invoice.client.address && (
            <div className="mt-2 text-ink-soft whitespace-pre-line">
              {invoice.client.address}
            </div>
          )}
          {invoice.client.email && (
            <div className="mt-1 text-ink-soft">{invoice.client.email}</div>
          )}
        </div>
        <div>
          <div className="inline-block min-w-[4rem]">
            <div className="text-xs font-display font-bold uppercase tracking-widest text-ink">
              From
            </div>
            <div className="h-0.5 bg-clay mt-1" />
          </div>
          <div className="mt-3 font-semibold text-base">{invoice.business.name}</div>
          {invoice.business.address && (
            <div className="mt-2 text-ink-soft whitespace-pre-line">
              {invoice.business.address}
            </div>
          )}
          {invoice.business.email && (
            <div className="mt-1 text-ink-soft">{invoice.business.email}</div>
          )}
          {invoice.business.phone && (
            <div className="mt-1 text-ink-soft">{invoice.business.phone}</div>
          )}
        </div>
      </div>

      <table className="w-full mb-10 text-sm border-collapse">
        <thead>
          <tr className="bg-cream-dark text-xs font-display font-bold uppercase tracking-widest text-ink-soft">
            <th className="text-left py-2 px-3 font-medium">Description</th>
            <th className="text-right py-2 px-2 font-medium w-14">Qty</th>
            <th className="text-right py-2 px-2 font-medium w-24 hidden sm:table-cell">
              Unit
            </th>
            <th className="text-right py-2 px-3 font-medium w-28">Total</th>
          </tr>
        </thead>
        <tbody>
          {invoice.lineItems.map((item) => (
            <tr
              key={item.id}
              className="even:bg-cream-dark odd:bg-clay-soft/40"
            >
              <td className="py-3 px-3 align-top">{item.description}</td>
              <td className="py-3 px-2 text-right align-top w-14">{item.quantity}</td>
              <td className="py-3 px-2 text-right align-top w-24 hidden sm:table-cell text-ink-soft">
                {formatMoney(item.unitPrice, invoice.currency)}
              </td>
              <td className="py-3 px-3 text-right align-top w-28 font-medium">
                {formatMoney(item.quantity * item.unitPrice, invoice.currency)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex justify-end mb-10">
        <div className="w-[220px] bg-ink text-cream p-4 text-sm space-y-2">
          <div className="flex justify-between text-cream/80">
            <span>Subtotal</span>
            <span>{formatMoney(invoice.subtotal, invoice.currency)}</span>
          </div>
          {invoice.taxTotal > 0 && (
            <div className="flex justify-between text-cream/80">
              <span>{getTaxLabel(invoice)}</span>
              <span>{formatMoney(invoice.taxTotal, invoice.currency)}</span>
            </div>
          )}
          <div className="flex justify-between items-baseline pt-2 border-b border-clay font-display font-bold text-base">
            <span>Total</span>
            <span>{formatMoney(invoice.total, invoice.currency)}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-6 text-xs text-ink-soft border-t border-edge pt-6">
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

      {(invoice.notes || invoice.paymentTerms) && (
        <div className="mt-8 space-y-4 text-sm text-ink-soft">
          {invoice.notes && (
            <div>
              <div className="text-xs font-display font-bold uppercase tracking-widest text-ink mb-1">
                Notes
              </div>
              <div className="text-ink">{invoice.notes}</div>
            </div>
          )}
          {invoice.paymentTerms && (
            <div>
              <div className="text-xs font-display font-bold uppercase tracking-widest text-ink mb-1">
                Payment terms
              </div>
              <div className="text-ink">{invoice.paymentTerms}</div>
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

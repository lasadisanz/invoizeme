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

export function ModernMinimal({ invoice }: Props) {
  return (
    <div className="bg-white text-ink max-w-3xl mx-auto p-12 shadow-lg rounded-sm print:max-w-none print:shadow-none print:rounded-none print:p-10 print:mx-0">
      {/* Header */}
      <div className="flex justify-between items-start mb-12">
        <div>
          {invoice.business.logoUrl && (
            <img
              src={invoice.business.logoUrl}
              alt={`${invoice.business.name} logo`}
              className="h-16 w-auto max-w-[200px] object-contain mb-4"
            />
          )}
          <h1 className="text-3xl font-bold tracking-tight">
            {invoice.business.name}
          </h1>
          <div className="text-sm text-neutral-600 mt-1 whitespace-pre-line">
            {invoice.business.address}
          </div>
          <div className="text-sm text-neutral-600 mt-1">
            {invoice.business.email}
          </div>
          {invoice.business.phone && (
            <div className="text-sm text-neutral-600">
              {invoice.business.phone}
            </div>
          )}
        </div>
        <div className="text-right">
          <div className="text-xs uppercase tracking-widest text-neutral-500">
            Invoice
          </div>
          <div className="text-2xl font-semibold mt-1">
            {invoice.invoiceNumber}
          </div>
        </div>
      </div>

      {/* Bill to + Dates */}
      <div className="grid grid-cols-2 gap-8 mb-10">
        <div>
          <div className="text-xs uppercase tracking-widest text-neutral-500 mb-2">
            Bill to
          </div>
          <div className="font-semibold">{invoice.client.name}</div>
          {invoice.client.address && (
            <div className="text-sm text-neutral-600 whitespace-pre-line mt-1">
              {invoice.client.address}
            </div>
          )}
          {invoice.client.email && (
            <div className="text-sm text-neutral-600">
              {invoice.client.email}
            </div>
          )}
        </div>
        <div className="text-right">
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="text-neutral-500">Issue date</div>
            <div>{formatDate(invoice.issueDate)}</div>
            {invoice.dueDate && (
              <>
                <div className="text-neutral-500">Due date</div>
                <div>{formatDate(invoice.dueDate)}</div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Line items */}
      <table className="w-full mb-10">
        <thead>
          <tr className="border-b-2 border-neutral-900 text-xs uppercase tracking-widest text-neutral-500">
            <th className="text-left py-3 font-medium">Description</th>
            <th className="text-right py-3 font-medium w-20">Qty</th>
            <th className="text-right py-3 font-medium w-28">Unit price</th>
            <th className="text-right py-3 font-medium w-28">Total</th>
          </tr>
        </thead>
        <tbody>
          {invoice.lineItems.map((item) => (
            <tr key={item.id} className="border-b border-neutral-200">
              <td className="py-3 text-sm">{item.description}</td>
              <td className="py-3 text-sm text-right">{item.quantity}</td>
              <td className="py-3 text-sm text-right">
                {formatMoney(item.unitPrice, invoice.currency)}
              </td>
              <td className="py-3 text-sm text-right">
                {formatMoney(item.quantity * item.unitPrice, invoice.currency)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Totals */}
      <div className="flex justify-end mb-10">
        <div className="w-64 text-sm">
          <div className="flex justify-between py-2">
            <span className="text-neutral-600">Subtotal</span>
            <span>{formatMoney(invoice.subtotal, invoice.currency)}</span>
          </div>
          {invoice.taxTotal > 0 && (
            <div className="flex justify-between py-2 border-b border-neutral-200">
              <span className="text-neutral-600">{getTaxLabel(invoice)}</span>
              <span>{formatMoney(invoice.taxTotal, invoice.currency)}</span>
            </div>
           )}
          <div className="flex justify-between py-3 font-semibold text-base">
            <span>Total</span>
            <span>{formatMoney(invoice.total, invoice.currency)}</span>
          </div>
        </div>
      </div>

      {/* Notes & Terms */}
      {(invoice.notes || invoice.paymentTerms) && (
        <div className="border-t border-neutral-200 pt-6 space-y-4">
          {invoice.notes && (
            <div>
              <div className="text-xs uppercase tracking-widest text-neutral-500 mb-1">
                Notes
              </div>
              <div className="text-sm">{invoice.notes}</div>
            </div>
          )}
          {invoice.paymentTerms && (
            <div>
              <div className="text-xs uppercase tracking-widest text-neutral-500 mb-1">
                Payment terms
              </div>
              <div className="text-sm">{invoice.paymentTerms}</div>
            </div>
          )}
        </div>
      )}

      {invoice.business.taxId && (
        <div className="text-xs text-neutral-500 mt-10 text-center">
          {invoice.business.taxIdLabel ?? 'Tax ID'}: {invoice.business.taxId}
        </div>
      )}
    </div>
  );
}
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

export function ClassicLedger({ invoice }: Props) {
  return (
    <div className="bg-white text-ink max-w-3xl mx-auto p-12 shadow-lg rounded-sm print:max-w-none print:shadow-none print:rounded-none print:p-10 print:mx-0">
      <div className="flex items-start gap-6 mb-8">
        {invoice.business.logoUrl && (
          <img
            src={invoice.business.logoUrl}
            alt={`${invoice.business.name} logo`}
            className="h-16 w-auto max-w-[200px] object-contain shrink-0"
          />
        )}
        <div className="flex-1 text-center min-w-0">
          <div className="text-xs uppercase tracking-widest text-neutral-600">
            STATEMENT OF ACCOUNT
          </div>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-neutral-900 mt-3">
            {invoice.business.name}
          </h1>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-10 text-sm text-neutral-800 mb-4">
        <div>
          <div className="text-xs uppercase tracking-widest text-neutral-500 mb-2 font-serif">
            From
          </div>
          <div className="font-serif font-semibold text-neutral-900">
            {invoice.business.name}
          </div>
          {invoice.business.address && (
            <div className="mt-1 whitespace-pre-line text-neutral-700">
              {invoice.business.address}
            </div>
          )}
          {invoice.business.email && (
            <div className="mt-1 text-neutral-700">{invoice.business.email}</div>
          )}
          {invoice.business.phone && (
            <div className="mt-1 text-neutral-700">{invoice.business.phone}</div>
          )}
          <div className="mt-3 text-neutral-600">
            <span className="text-neutral-500">Issue date: </span>
            <span className="font-serif">{formatDate(invoice.issueDate)}</span>
          </div>
          {invoice.dueDate && (
            <div className="text-neutral-600">
              <span className="text-neutral-500">Due date: </span>
              <span className="font-serif">{formatDate(invoice.dueDate)}</span>
            </div>
          )}
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-neutral-500 mb-2 font-serif">
            Bill to
          </div>
          <div className="font-serif font-semibold text-neutral-900">
            {invoice.client.name}
          </div>
          {invoice.client.address && (
            <div className="mt-1 whitespace-pre-line text-neutral-700">
              {invoice.client.address}
            </div>
          )}
          {invoice.client.email && (
            <div className="mt-1 text-neutral-700">{invoice.client.email}</div>
          )}
        </div>
      </div>
      <div className="border-b-2 border-neutral-900 mb-8" />

      <div className="border-y-2 border-neutral-900 mb-10">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b-2 border-neutral-900 text-xs uppercase tracking-widest text-neutral-600">
              <th className="text-left py-3 font-serif font-medium pr-4">
                Description
              </th>
              <th className="text-right py-3 font-serif font-medium w-16">Qty</th>
              <th className="text-right py-3 font-serif font-medium w-28">
                Unit price
              </th>
              <th className="text-right py-3 font-serif font-medium w-28">Total</th>
            </tr>
          </thead>
          <tbody>
            {invoice.lineItems.map((item) => (
              <tr key={item.id} className="border-b border-neutral-300">
                <td className="py-3 text-neutral-900 pr-4">{item.description}</td>
                <td className="py-3 text-right font-serif text-neutral-900">
                  {item.quantity}
                </td>
                <td className="py-3 text-right font-serif text-neutral-900">
                  {formatMoney(item.unitPrice, invoice.currency)}
                </td>
                <td className="py-3 text-right font-serif text-neutral-900">
                  {formatMoney(item.quantity * item.unitPrice, invoice.currency)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-end mb-10">
        <div className="w-72 text-sm text-neutral-800">
          <div className="flex justify-between py-1.5 font-serif">
            <span className="text-neutral-600">Subtotal</span>
            <span className="font-serif text-neutral-900">
              {formatMoney(invoice.subtotal, invoice.currency)}
            </span>
          </div>
          {invoice.taxTotal > 0 && (
            <div className="flex justify-between py-1.5 border-b border-neutral-300 font-serif">
              <span className="text-neutral-600">{getTaxLabel(invoice)}</span>
              <span className="text-neutral-900">
                {formatMoney(invoice.taxTotal, invoice.currency)}
              </span>
            </div>
          )}
          <div className="border-t-4 border-double border-neutral-900 mt-2 pt-3 flex justify-between items-baseline font-serif font-semibold text-base text-neutral-900">
            <span>Total</span>
            <span>{formatMoney(invoice.total, invoice.currency)}</span>
          </div>
        </div>
      </div>

      {(invoice.notes || invoice.paymentTerms) && (
        <div className="border-t border-neutral-300 pt-6 space-y-4 text-sm text-neutral-800">
          {invoice.notes && (
            <div>
              <div className="text-xs uppercase tracking-widest text-neutral-500 mb-1 font-serif">
                Notes
              </div>
              <div className="whitespace-pre-line">{invoice.notes}</div>
            </div>
          )}
          {invoice.paymentTerms && (
            <div>
              <div className="text-xs uppercase tracking-widest text-neutral-500 mb-1 font-serif">
                Payment terms
              </div>
              <div className="whitespace-pre-line">{invoice.paymentTerms}</div>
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

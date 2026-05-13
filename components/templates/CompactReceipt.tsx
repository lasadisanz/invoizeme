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

export function CompactReceipt({ invoice }: Props) {
  return (
    <div className="bg-white text-ink max-w-md mx-auto p-8 shadow-lg rounded-sm print:max-w-none print:shadow-none print:rounded-none print:p-8 print:mx-0">
      <div className="border-2 border-dashed border-edge rounded-sm p-6">
        {invoice.business.logoUrl && (
          <div className="flex justify-center mb-4">
            <img
              src={invoice.business.logoUrl}
              alt={`${invoice.business.name} logo`}
              className="max-h-12 w-auto object-contain"
            />
          </div>
        )}

        <div className="text-center">
          <div className="text-xs uppercase tracking-widest text-ink-soft">
            INVOICE
          </div>
          <div className="text-2xl font-bold mt-1">{invoice.invoiceNumber}</div>
        </div>

        <div className="mt-6 space-y-5 text-sm">
          <div>
            <div className="text-xs uppercase tracking-widest text-ink-soft mb-1">
              From
            </div>
            <div className="font-semibold">{invoice.business.name}</div>
            {invoice.business.address && (
              <div className="text-ink-soft whitespace-pre-line mt-1">
                {invoice.business.address}
              </div>
            )}
            {invoice.business.email && (
              <div className="text-ink-soft mt-1">{invoice.business.email}</div>
            )}
            {invoice.business.phone && (
              <div className="text-ink-soft mt-1">{invoice.business.phone}</div>
            )}
          </div>

          <div>
            <div className="text-xs uppercase tracking-widest text-ink-soft mb-1">
              Bill to
            </div>
            <div className="font-semibold">{invoice.client.name}</div>
            {invoice.client.address && (
              <div className="text-ink-soft whitespace-pre-line mt-1">
                {invoice.client.address}
              </div>
            )}
            {invoice.client.email && (
              <div className="text-ink-soft mt-1">{invoice.client.email}</div>
            )}
          </div>

          <div className="text-xs text-ink-soft border-t border-edge pt-3">
            <span>Issue {formatDate(invoice.issueDate)}</span>
            {invoice.dueDate && (
              <span className="ml-2">· Due {formatDate(invoice.dueDate)}</span>
            )}
          </div>
        </div>

        <div className="mt-6 space-y-3 border-t border-edge pt-4">
          {invoice.lineItems.map((item) => (
            <div key={item.id} className="text-sm">
              <div className="flex justify-between gap-3 items-start">
                <div className="min-w-0 flex-1 font-medium">{item.description}</div>
                <div className="shrink-0 font-mono text-right">
                  {formatMoney(item.quantity * item.unitPrice, invoice.currency)}
                </div>
              </div>
              <div className="flex justify-between gap-3 mt-0.5 text-xs text-ink-soft">
                <span>
                  {item.quantity} ×{' '}
                  <span className="font-mono">
                    {formatMoney(item.unitPrice, invoice.currency)}
                  </span>
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 border-t border-edge pt-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-ink-soft">Subtotal</span>
            <span className="font-mono">
              {formatMoney(invoice.subtotal, invoice.currency)}
            </span>
          </div>
          {invoice.taxTotal > 0 && (
            <div className="flex justify-between">
              <span className="text-ink-soft">{getTaxLabel(invoice)}</span>
              <span className="font-mono">
                {formatMoney(invoice.taxTotal, invoice.currency)}
              </span>
            </div>
          )}
          <div className="border-t border-edge pt-2 flex justify-between font-semibold text-base">
            <span>Total</span>
            <span className="font-mono">
              {formatMoney(invoice.total, invoice.currency)}
            </span>
          </div>
        </div>

        {(invoice.notes || invoice.paymentTerms) && (
          <div className="mt-6 border-t border-edge pt-4 space-y-3 text-xs text-ink-soft">
            {invoice.notes && (
              <div>
                <div className="uppercase tracking-widest mb-1">Notes</div>
                <div className="text-ink">{invoice.notes}</div>
              </div>
            )}
            {invoice.paymentTerms && (
              <div>
                <div className="uppercase tracking-widest mb-1">Terms</div>
                <div className="text-ink">{invoice.paymentTerms}</div>
              </div>
            )}
          </div>
        )}

        {invoice.business.taxId && (
          <div className="text-xs text-ink-soft mt-6 text-center border-t border-edge pt-4">
            {invoice.business.taxIdLabel ?? 'Tax ID'}: {invoice.business.taxId}
          </div>
        )}
      </div>
    </div>
  );
}

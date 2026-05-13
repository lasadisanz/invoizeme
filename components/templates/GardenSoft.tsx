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

export function GardenSoft({ invoice }: Props) {
  const initial =
    invoice.business.name.trim().charAt(0).toUpperCase() || '?';

  return (
    <div className="bg-[#F0F2EC] text-[#3A4A30] max-w-3xl mx-auto p-8 font-serif print:max-w-none print:p-6 print:mx-0">
      <div className="bg-white rounded-3xl p-10 shadow-lg print:shadow-none print:rounded-2xl">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6 pb-6 border-b border-[#D4DFC8]">
          <div className="flex items-start gap-4 min-w-0">
            <div className="w-10 h-10 shrink-0 rounded-full bg-[#D4DFC8] flex items-center justify-center text-lg italic text-[#3A4A30] font-serif">
              {initial}
            </div>
            <div>
              <h1 className="font-serif text-2xl font-semibold text-[#3A4A30] tracking-tight">
                {invoice.business.name}
              </h1>
              {invoice.business.address && (
                <p className="mt-2 text-sm text-[#7A8870] whitespace-pre-line">
                  {invoice.business.address}
                </p>
              )}
              {(invoice.business.email || invoice.business.phone) && (
                <p className="mt-1 text-sm text-[#7A8870]">
                  {[invoice.business.email, invoice.business.phone]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
              )}
            </div>
          </div>
          <div className="text-right shrink-0">
            <div className="text-[10px] uppercase tracking-widest text-[#7A8870]">
              Invoice
            </div>
            <div className="font-serif text-2xl font-semibold text-[#3A4A30] mt-1">
              {invoice.invoiceNumber}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 py-8 text-sm font-serif">
          <div>
            <div className="text-[10px] uppercase tracking-wide text-[#7A8870] mb-2">
              For
            </div>
            <div className="text-[#3A4A30] font-medium">{invoice.client.name}</div>
            {invoice.client.address && (
              <div className="mt-2 text-[#3A4A30] whitespace-pre-line">
                {invoice.client.address}
              </div>
            )}
            {invoice.client.email && (
              <div className="mt-1 text-[#7A8870]">{invoice.client.email}</div>
            )}
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-wide text-[#7A8870] mb-2">
              Session date
            </div>
            <div className="text-[#3A4A30]">{formatDate(invoice.issueDate)}</div>
            {invoice.dueDate && (
              <div className="mt-3">
                <div className="text-[10px] uppercase tracking-wide text-[#7A8870] mb-1">
                  Due
                </div>
                <div className="text-[#3A4A30]">{formatDate(invoice.dueDate)}</div>
              </div>
            )}
          </div>
        </div>

        <div className="mb-8">
          {invoice.lineItems.map((item) => (
            <div
              key={item.id}
              className="bg-[#F7F9F3] rounded-2xl p-5 mb-3 last:mb-0"
            >
              <div className="flex justify-between gap-4 items-start">
                <div className="min-w-0 flex-1">
                  <div className="font-serif font-medium text-[#3A4A30]">
                    {item.description}
                  </div>
                  <div className="mt-1 text-sm text-[#7A8870] italic font-serif">
                    {item.quantity} × {formatMoney(item.unitPrice, invoice.currency)}
                  </div>
                </div>
                <div className="shrink-0 font-serif font-semibold text-[#3A4A30] text-right tabular-nums">
                  {formatMoney(item.quantity * item.unitPrice, invoice.currency)}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-end font-serif text-sm text-[#3A4A30]">
          <div className="w-full max-w-xs space-y-2">
            <div className="flex justify-between text-[#7A8870]">
              <span>Subtotal</span>
              <span className="text-[#3A4A30] tabular-nums">
                {formatMoney(invoice.subtotal, invoice.currency)}
              </span>
            </div>
            {invoice.taxTotal > 0 && (
              <div className="flex justify-between text-[#7A8870]">
                <span>{getTaxLabel(invoice)}</span>
                <span className="text-[#3A4A30] tabular-nums">
                  {formatMoney(invoice.taxTotal, invoice.currency)}
                </span>
              </div>
            )}
            <div className="flex justify-end pt-2">
              <div className="inline-flex items-center gap-3 bg-[#D4DFC8] rounded-full px-5 py-2 font-semibold text-[#3A4A30]">
                <span>Total</span>
                <span className="tabular-nums">
                  {formatMoney(invoice.total, invoice.currency)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {(invoice.notes || invoice.paymentTerms) && (
          <div className="mt-8 pt-6 border-t border-[#D4DFC8] space-y-3 text-sm text-[#7A8870] font-serif">
            {invoice.notes && <p className="text-[#3A4A30]">{invoice.notes}</p>}
            {invoice.paymentTerms && (
              <p className="text-[#3A4A30]">{invoice.paymentTerms}</p>
            )}
          </div>
        )}

        {invoice.business.taxId && (
          <div className="text-xs text-[#7A8870] mt-8 text-center font-serif">
            {invoice.business.taxIdLabel ?? 'Tax ID'}: {invoice.business.taxId}
          </div>
        )}
      </div>
    </div>
  );
}

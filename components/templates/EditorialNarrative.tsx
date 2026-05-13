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

function volumeIssueLine(invoice: Invoice): string {
  const d = new Date(invoice.issueDate);
  const vol = d
    .toLocaleDateString('en-NZ', { month: 'long', year: 'numeric' })
    .toUpperCase();
  return `${vol} · ${invoice.invoiceNumber.toUpperCase()}`;
}

export function EditorialNarrative({ invoice }: Props) {
  return (
    <div className="bg-cream text-ink max-w-3xl mx-auto p-14 shadow-lg rounded-sm font-serif print:max-w-none print:shadow-none print:rounded-none print:p-12 print:mx-0">
      <div className="text-center">
        <div className="text-xs tracking-[0.3em] text-ink-soft uppercase">
          {volumeIssueLine(invoice)}
        </div>
        <div className="flex flex-col items-center gap-0.5 mt-5 mb-6 max-w-md mx-auto">
          <div className="w-full border-b border-ink" />
          <div className="w-full border-b border-ink" />
        </div>

        <h1 className="font-serif text-3xl font-normal tracking-tight">
          {invoice.business.name}
        </h1>
        {invoice.notes && (
          <p className="mt-3 text-sm italic text-ink-soft max-w-lg mx-auto">
            {invoice.notes}
          </p>
        )}
        <div className="mx-auto mt-6 h-px w-[120px] bg-ink/30" />
      </div>

      <div className="flex justify-between items-start gap-8 mt-10 mb-12 text-sm">
        <div>
          <div className="text-[10px] uppercase tracking-widest text-ink-soft mb-2">
            For the attention of
          </div>
          <div className="font-serif text-base text-ink">{invoice.client.name}</div>
          {invoice.client.address && (
            <div className="mt-2 text-ink-soft whitespace-pre-line">
              {invoice.client.address}
            </div>
          )}
          {invoice.client.email && (
            <div className="mt-1 text-ink-soft">{invoice.client.email}</div>
          )}
        </div>
        <div className="text-right shrink-0">
          <div className="text-[10px] uppercase tracking-widest text-ink-soft">
            INVOICE №
          </div>
          <div className="font-serif text-xl mt-1">{invoice.invoiceNumber}</div>
          <div className="mt-4 text-ink-soft text-xs">
            <div>{formatDate(invoice.issueDate)}</div>
            {invoice.dueDate && <div>Due {formatDate(invoice.dueDate)}</div>}
          </div>
        </div>
      </div>

      <div className="border-t border-b border-ink/20 my-10">
        {invoice.lineItems.map((item) => (
          <div
            key={item.id}
            className="flex justify-between gap-6 py-4 text-sm"
          >
            <div className="min-w-0 flex-1 font-serif text-ink leading-relaxed">
              {item.description}
            </div>
            <div className="shrink-0 font-serif italic text-ink text-right tabular-nums">
              {formatMoney(item.quantity * item.unitPrice, invoice.currency)}
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-end">
        <div className="w-full max-w-xs text-sm font-serif">
          <div className="flex justify-between text-ink-soft py-1">
            <span>Subtotal</span>
            <span className="not-italic text-ink">
              {formatMoney(invoice.subtotal, invoice.currency)}
            </span>
          </div>
          {invoice.taxTotal > 0 && (
            <div className="flex justify-between text-ink-soft py-1">
              <span>{getTaxLabel(invoice)}</span>
              <span className="not-italic text-ink">
                {formatMoney(invoice.taxTotal, invoice.currency)}
              </span>
            </div>
          )}
          <div className="pt-4 mt-2 space-y-1">
            <div className="border-t border-ink/40" />
            <div className="border-t border-ink/40" />
            <div className="flex justify-between items-baseline pt-3 text-ink-soft">
              <span className="uppercase tracking-widest text-[10px]">
                Total due
              </span>
            </div>
            <div className="text-right font-serif italic text-2xl text-ink tabular-nums">
              {formatMoney(invoice.total, invoice.currency)}
            </div>
          </div>
        </div>
      </div>

      {invoice.paymentTerms && (
        <div className="mt-12 pt-8 border-t border-ink/15 text-sm text-ink-soft font-serif">
          <div className="text-[10px] uppercase tracking-widest mb-2">Terms</div>
          <div className="text-ink">{invoice.paymentTerms}</div>
        </div>
      )}

      {invoice.business.taxId && (
        <div className="text-xs text-ink-soft mt-12 text-center">
          {invoice.business.taxIdLabel ?? 'Tax ID'}: {invoice.business.taxId}
        </div>
      )}
    </div>
  );
}

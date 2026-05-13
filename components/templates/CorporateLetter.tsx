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

function addressLine(invoice: Invoice): string {
  const parts: string[] = [];
  if (invoice.business.address) {
    parts.push(
      invoice.business.address.replace(/\n+/g, ' ').replace(/\s+/g, ' ').trim()
    );
  }
  if (invoice.business.phone) parts.push(invoice.business.phone);
  if (invoice.business.email) parts.push(invoice.business.email);
  return parts.join(' · ');
}

export function CorporateLetter({ invoice }: Props) {
  const line = addressLine(invoice);

  return (
    <div className="bg-white text-ink max-w-3xl mx-auto p-14 shadow-lg rounded-sm print:max-w-none print:shadow-none print:rounded-none print:p-12 print:mx-0">
      <div className="text-center">
        <h1 className="font-display font-bold text-2xl uppercase tracking-[0.15em]">
          {invoice.business.name}
        </h1>
        <div
          className="border-t border-b border-ink h-[2px] my-2 mx-auto w-20"
          aria-hidden
        />
        {line && (
          <p className="text-xs text-ink-soft tracking-wider max-w-2xl mx-auto">
            {line}
          </p>
        )}
      </div>

      <div className="mt-10 text-right">
        <div className="text-[10px] uppercase tracking-widest text-ink-soft">
          Invoice
        </div>
        <div className="font-display font-bold text-3xl mt-1">
          {invoice.invoiceNumber}
        </div>
        <div className="mt-3 text-sm text-ink-soft space-y-0.5">
          <div>Issue {formatDate(invoice.issueDate)}</div>
          {invoice.dueDate && <div>Due {formatDate(invoice.dueDate)}</div>}
        </div>
      </div>

      <div className="mt-12 text-left">
        <div className="text-xs uppercase tracking-widest text-ink-soft mb-1">
          To:
        </div>
        <div className="font-semibold">{invoice.client.name}</div>
        {invoice.client.address && (
          <div className="mt-2 text-sm text-ink-soft whitespace-pre-line">
            {invoice.client.address}
          </div>
        )}
        {invoice.client.email && (
          <div className="mt-1 text-sm text-ink-soft">{invoice.client.email}</div>
        )}
      </div>

      <div className="border-t border-edge my-10" />

      <table className="w-full text-sm mb-0 border-collapse">
        <tbody>
          {invoice.lineItems.map((item) => (
            <tr key={item.id}>
              <td className="py-2 pr-4 align-top">{item.description}</td>
              <td className="py-2 text-right align-top whitespace-nowrap tabular-nums">
                {formatMoney(item.quantity * item.unitPrice, invoice.currency)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="border-t border-edge mt-6 mb-10" />

      <div className="flex justify-end mb-10">
        <div className="w-56 text-sm space-y-1 text-right">
          <div className="flex justify-between gap-6">
            <span className="text-ink-soft">Subtotal</span>
            <span>{formatMoney(invoice.subtotal, invoice.currency)}</span>
          </div>
          {invoice.taxTotal > 0 && (
            <div className="flex justify-between gap-6">
              <span className="text-ink-soft">{getTaxLabel(invoice)}</span>
              <span>{formatMoney(invoice.taxTotal, invoice.currency)}</span>
            </div>
          )}
          <div className="flex justify-between gap-6 font-bold pt-1">
            <span>Total</span>
            <span>{formatMoney(invoice.total, invoice.currency)}</span>
          </div>
        </div>
      </div>

      {invoice.paymentTerms && (
        <p className="text-sm text-ink leading-relaxed text-justify max-w-none">
          {invoice.paymentTerms}
        </p>
      )}

      {invoice.notes && (
        <p className="text-sm text-ink leading-relaxed text-justify max-w-none mt-6">
          {invoice.notes}
        </p>
      )}

      {invoice.business.taxId && (
        <div className="text-xs text-ink-faint tracking-widest uppercase text-center mt-14">
          {invoice.business.taxIdLabel ?? 'Tax ID'}: {invoice.business.taxId}
        </div>
      )}
    </div>
  );
}

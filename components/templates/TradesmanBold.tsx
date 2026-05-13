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

export function TradesmanBold({ invoice }: Props) {
  const licenseLine =
    invoice.business.taxId &&
    `${invoice.business.taxIdLabel ?? 'License'}: ${invoice.business.taxId}`;

  return (
    <div className="bg-white text-ink max-w-3xl mx-auto p-0 shadow-lg rounded-sm overflow-hidden print:max-w-none print:shadow-none print:rounded-none print:mx-0">
      <header className="bg-[#0F3A5F] text-white px-10 py-8 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6">
        <div className="min-w-0">
          <h1 className="font-bold text-2xl uppercase tracking-tight">
            {invoice.business.name}
          </h1>
          {licenseLine && (
            <p className="mt-2 text-blue-100 text-xs tracking-wider">{licenseLine}</p>
          )}
        </div>
        <div className="shrink-0 bg-white text-[#0F3A5F] px-4 py-3 rounded-sm shadow-sm">
          <div className="text-[10px] font-bold uppercase tracking-widest text-[#0F3A5F]/80">
            Invoice
          </div>
          <div className="font-mono text-2xl font-bold leading-tight mt-0.5">
            {invoice.invoiceNumber}
          </div>
        </div>
      </header>

      <div className="p-10 print:p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="bg-[#F5F7FA] p-5">
            <div className="text-[#0F3A5F] font-bold uppercase text-xs tracking-widest mb-3">
              Bill to
            </div>
            <div className="font-semibold text-base">{invoice.client.name}</div>
            {invoice.client.address && (
              <div className="mt-2 text-sm text-ink/80 whitespace-pre-line">
                {invoice.client.address}
              </div>
            )}
            {invoice.client.email && (
              <div className="mt-1 text-sm text-ink/80">{invoice.client.email}</div>
            )}
          </div>
          <div className="bg-[#F5F7FA] p-5">
            <div className="text-[#0F3A5F] font-bold uppercase text-xs tracking-widest mb-3">
              Job details
            </div>
            <div className="text-sm space-y-1">
              <div>
                <span className="text-ink/60">Issue: </span>
                {formatDate(invoice.issueDate)}
              </div>
              {invoice.dueDate && (
                <div>
                  <span className="text-ink/60">Due: </span>
                  {formatDate(invoice.dueDate)}
                </div>
              )}
            </div>
          </div>
        </div>

        <table className="w-full text-sm mb-8 border-collapse">
          <thead>
            <tr className="bg-[#0F3A5F] text-white">
              <th className="text-left py-2 px-3 text-xs uppercase tracking-widest font-medium">
                Description
              </th>
              <th className="text-right py-2 px-3 text-xs uppercase tracking-widest font-medium w-16">
                Hrs
              </th>
              <th className="text-right py-2 px-3 text-xs uppercase tracking-widest font-medium w-28">
                Rate
              </th>
              <th className="text-right py-2 px-3 text-xs uppercase tracking-widest font-medium w-32">
                Amount
              </th>
            </tr>
          </thead>
          <tbody>
            {invoice.lineItems.map((item, i) => (
              <tr
                key={item.id}
                className={
                  i > 0 ? 'border-t border-neutral-200' : ''
                }
              >
                <td className="py-3 px-3 align-top">{item.description}</td>
                <td className="py-3 px-3 text-right font-mono align-top">
                  {item.quantity}
                </td>
                <td className="py-3 px-3 text-right font-mono text-ink/90 align-top">
                  {formatMoney(item.unitPrice, invoice.currency)}
                </td>
                <td className="py-3 px-3 text-right font-mono font-medium align-top">
                  {formatMoney(item.quantity * item.unitPrice, invoice.currency)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex justify-end mb-8">
          <div className="w-[220px] bg-[#0F3A5F] text-white p-4 text-sm space-y-2">
            <div className="flex justify-between text-blue-100 text-xs">
              <span>Subtotal</span>
              <span className="font-mono text-white">
                {formatMoney(invoice.subtotal, invoice.currency)}
              </span>
            </div>
            {invoice.taxTotal > 0 && (
              <div className="flex justify-between text-blue-100 text-xs">
                <span>{getTaxLabel(invoice)}</span>
                <span className="font-mono text-white">
                  {formatMoney(invoice.taxTotal, invoice.currency)}
                </span>
              </div>
            )}
            <div className="border-t border-blue-100/40 pt-3 mt-1 flex justify-between items-baseline font-mono font-extrabold text-base tracking-tight">
              <span className="text-blue-100 text-[10px] font-bold uppercase tracking-widest leading-tight">
                Total due
              </span>
              <span>{formatMoney(invoice.total, invoice.currency)}</span>
            </div>
          </div>
        </div>

        {(invoice.notes || invoice.paymentTerms) && (
          <div className="border-t border-neutral-200 pt-6 space-y-3 text-sm text-ink/80">
            {invoice.notes && <p>{invoice.notes}</p>}
            {invoice.paymentTerms && <p>{invoice.paymentTerms}</p>}
          </div>
        )}
      </div>
    </div>
  );
}

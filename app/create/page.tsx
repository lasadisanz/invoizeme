'use client';

import { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Invoice, LineItem, Currency, TaxMode } from '@/types/invoice';
import { templates, getTemplate } from '@/components/templates/registry';
import { createEmptyInvoice } from '@/lib/empty-invoice';
import { calculateTotals } from '@/lib/tax';
import { Plus, Trash2, Download, ArrowLeft, Upload } from 'lucide-react';
import Link from 'next/link';

export default function CreatePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-cream" aria-hidden />}>
      <CreatePageContent />
    </Suspense>
  );
}

function CreatePageContent() {
  const [invoice, setInvoice] = useState<Invoice>(() => createEmptyInvoice());

  const searchParams = useSearchParams();
  const templateParam = searchParams.get('template');

  useEffect(() => {
    if (templateParam) {
      setInvoice((p) => ({ ...p, templateId: templateParam }));
    }
  }, [templateParam]);

  // Recompute totals whenever line items or tax mode change
  const totals = useMemo(
    () => calculateTotals(invoice.lineItems, invoice.taxMode),
    [invoice.lineItems, invoice.taxMode]
  );

  // Apply computed totals to what the preview sees
  const invoiceWithTotals: Invoice = { ...invoice, ...totals };

  const SelectedTemplate = getTemplate(invoice.templateId).component;

  const updateBusiness = (field: keyof Invoice['business'], value: string) => {
    setInvoice((p) => ({ ...p, business: { ...p.business, [field]: value } }));
  };

  const updateClient = (field: keyof Invoice['client'], value: string) => {
    setInvoice((p) => ({ ...p, client: { ...p.client, [field]: value } }));
  };

  const updateLineItem = (
    id: string,
    field: keyof LineItem,
    value: string | number
  ) => {
    setInvoice((p) => ({
      ...p,
      lineItems: p.lineItems.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
  };

  const addLineItem = () => {
    const newItem: LineItem = {
      id: Date.now().toString(),
      description: '',
      quantity: 1,
      unitPrice: 0,
      taxRate: 15,
    };
    setInvoice((p) => ({ ...p, lineItems: [...p.lineItems, newItem] }));
  };

  const removeLineItem = (id: string) => {
    setInvoice((p) => ({
      ...p,
      lineItems: p.lineItems.filter((item) => item.id !== id),
    }));
  };

  return (
    <div className="min-h-screen bg-cream">
      <div className="border-b border-edge bg-cream print:hidden">
        <div className="max-w-[1600px] mx-auto px-6 py-3 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-ink-soft hover:text-ink transition-colors"
          >
            <ArrowLeft size={16} />
            Back
          </Link>
          <span className="font-display font-bold text-sm">New invoice</span>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 bg-ink text-cream px-4 py-2 rounded-[10px] hover:bg-clay transition-colors text-sm font-medium"
          >
            <Download size={16} />
            Download PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6 max-w-[1600px] mx-auto print:block print:p-0 print:max-w-none">
        {/* Editor pane */}
        <div className="bg-white rounded-lg shadow-sm p-6 space-y-8 max-h-[calc(100vh-3rem)] overflow-y-auto print:hidden">
          <h2 className="text-xl font-display font-bold">Edit invoice</h2>

          {/* Invoice meta */}
          <section className="space-y-3">
            <SectionLabel>Invoice details</SectionLabel>
            <div className="grid grid-cols-2 gap-3">
              <Field
                label="Invoice number"
                value={invoice.invoiceNumber}
                onChange={(v) =>
                  setInvoice((p) => ({ ...p, invoiceNumber: v }))
                }
              />
              <SelectField
                label="Currency"
                value={invoice.currency}
                onChange={(v) =>
                  setInvoice((p) => ({ ...p, currency: v as Currency }))
                }
                options={[
                  { value: 'NZD', label: 'NZD — New Zealand Dollar' },
                  { value: 'AUD', label: 'AUD — Australian Dollar' },
                  { value: 'GBP', label: 'GBP — British Pound' },
                  { value: 'USD', label: 'USD — US Dollar' },
                ]}
              />
              <Field
                label="Issue date"
                type="date"
                value={invoice.issueDate}
                onChange={(v) => setInvoice((p) => ({ ...p, issueDate: v }))}
              />
              <Field
                label="Due date"
                type="date"
                value={invoice.dueDate ?? ''}
                onChange={(v) => setInvoice((p) => ({ ...p, dueDate: v }))}
              />
              <SelectField
                label="Tax mode"
                value={invoice.taxMode}
                onChange={(v) =>
                  setInvoice((p) => ({ ...p, taxMode: v as TaxMode }))
                }
                options={[
                  { value: 'exclusive', label: 'Tax exclusive (added on top)' },
                  { value: 'inclusive', label: 'Tax inclusive (in price)' },
                  { value: 'none', label: 'No tax' },
                ]}
              />
              <SelectField
                label="Template"
                value={invoice.templateId}
                onChange={(v) => setInvoice((p) => ({ ...p, templateId: v }))}
                options={templates.map((t) => ({ value: t.id, label: t.name }))}
              />
            </div>
          </section>

          {/* Business */}
          <section className="space-y-3">
            <SectionLabel>From (your business)</SectionLabel>

            <label className="inline-block">
              <span className="block text-xs text-ink-soft mb-1">Logo</span>
              <div className="w-24 h-24 border border-dashed border-edge rounded-[10px] flex items-center justify-center bg-white overflow-hidden relative cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const reader = new FileReader();
                    reader.onload = () => {
                      const result = reader.result;
                      if (typeof result === 'string') {
                        updateBusiness('logoUrl', result);
                      }
                    };
                    reader.readAsDataURL(file);
                  }}
                />

                {invoice.business.logoUrl ? (
                  <>
                    <img
                      src={invoice.business.logoUrl}
                      alt={`${invoice.business.name} logo`}
                      className="w-full h-full object-contain p-2"
                    />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        updateBusiness('logoUrl', '');
                      }}
                      className="absolute top-1 right-1 w-6 h-6 rounded-full bg-white/90 border border-edge text-ink-soft hover:text-ink flex items-center justify-center leading-none"
                      aria-label="Remove logo"
                      title="Remove logo"
                    >
                      ×
                    </button>
                  </>
                ) : (
                  <div className="flex flex-col items-center gap-1 text-ink-soft text-xs">
                    <Upload size={16} />
                    <span>Add logo</span>
                  </div>
                )}
              </div>
            </label>

            <Field label="Business name" value={invoice.business.name} onChange={(v) => updateBusiness('name', v)} />
            <Field label="Email" value={invoice.business.email} onChange={(v) => updateBusiness('email', v)} />
            <Field label="Phone" value={invoice.business.phone ?? ''} onChange={(v) => updateBusiness('phone', v)} />
            <Field label="Address" value={invoice.business.address} onChange={(v) => updateBusiness('address', v)} multiline />
            <Field label="GST/Tax number" value={invoice.business.taxId ?? ''} onChange={(v) => updateBusiness('taxId', v)} />
          </section>

          {/* Client */}
          <section className="space-y-3">
            <SectionLabel>Bill to (client)</SectionLabel>
            <Field label="Client name" value={invoice.client.name} onChange={(v) => updateClient('name', v)} />
            <Field label="Email" value={invoice.client.email ?? ''} onChange={(v) => updateClient('email', v)} />
            <Field label="Address" value={invoice.client.address ?? ''} onChange={(v) => updateClient('address', v)} multiline />
          </section>

          {/* Line items */}
          <section className="space-y-3">
            <SectionLabel>Line items</SectionLabel>
            <div className="space-y-2">
              <div className="grid grid-cols-12 gap-2 text-xs text-ink-soft px-1">
                <div className="col-span-5">Description</div>
                <div className="col-span-2 text-right">Qty</div>
                <div className="col-span-2 text-right">Unit price</div>
                <div className="col-span-2 text-right">Tax %</div>
                <div className="col-span-1"></div>
              </div>
              {invoice.lineItems.map((item) => (
                <div key={item.id} className="grid grid-cols-12 gap-2 items-start">
                  <input
                    className="col-span-5 px-2 py-2 border border-edge rounded text-sm"
                    placeholder="What did you do?"
                    value={item.description}
                    onChange={(e) => updateLineItem(item.id, 'description', e.target.value)}
                  />
                  <input
                    className="col-span-2 px-2 py-2 border border-edge rounded text-sm text-right"
                    type="number"
                    value={item.quantity}
                    onChange={(e) => updateLineItem(item.id, 'quantity', parseFloat(e.target.value) || 0)}
                  />
                  <input
                    className="col-span-2 px-2 py-2 border border-edge rounded text-sm text-right"
                    type="number"
                    value={item.unitPrice}
                    onChange={(e) => updateLineItem(item.id, 'unitPrice', parseFloat(e.target.value) || 0)}
                  />
                  <input
                    className="col-span-2 px-2 py-2 border border-edge rounded text-sm text-right"
                    type="number"
                    value={item.taxRate}
                    onChange={(e) => updateLineItem(item.id, 'taxRate', parseFloat(e.target.value) || 0)}
                  />
                  <button
                    type="button"
                    onClick={() => removeLineItem(item.id)}
                    className="col-span-1 p-2 text-neutral-400 hover:text-red-500 flex items-center justify-center"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={addLineItem}
              className="flex items-center gap-2 text-sm text-clay hover:text-clay-dark mt-2"
            >
              <Plus size={16} /> Add line item
            </button>
          </section>

          {/* Notes */}
          <section className="space-y-3">
            <SectionLabel>Notes & payment terms</SectionLabel>
            <Field label="Notes" value={invoice.notes ?? ''} onChange={(v) => setInvoice((p) => ({ ...p, notes: v }))} multiline />
            <Field label="Payment terms" value={invoice.paymentTerms ?? ''} onChange={(v) => setInvoice((p) => ({ ...p, paymentTerms: v }))} multiline />
          </section>
        </div>

        {/* Live preview pane */}
        <div className="lg:sticky lg:top-6 self-start max-h-[calc(100vh-3rem)] overflow-y-auto print:max-h-none print:overflow-visible print:static">
          <SelectedTemplate invoice={invoiceWithTotals} />
        </div>
      </div>
    </div>
  );
}

/* ----- small reusable bits below ----- */

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-xs font-display font-bold text-ink-soft uppercase tracking-widest">
      {children}
    </h3>
  );
}

interface FieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  multiline?: boolean;
}

function Field({ label, value, onChange, type = 'text', multiline = false }: FieldProps) {
  return (
    <label className="block">
      <span className="block text-xs text-ink-soft mb-1">{label}</span>
      {multiline ? (
        <textarea
          className="w-full px-3 py-2 border border-edge rounded text-sm"
          rows={3}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          className="w-full px-3 py-2 border border-edge rounded text-sm"
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </label>
  );
}

interface SelectFieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}

function SelectField({ label, value, onChange, options }: SelectFieldProps) {
  return (
    <label className="block">
      <span className="block text-xs text-ink-soft mb-1">{label}</span>
      <select
        className="w-full px-3 py-2 border border-edge rounded text-sm bg-white"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </label>
  );
}
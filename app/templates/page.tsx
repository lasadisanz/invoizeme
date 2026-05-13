import Link from 'next/link';
import { Receipt } from 'lucide-react';
import { templates, getTemplate } from '@/components/templates/registry';
import { sampleInvoice } from '@/lib/sample-data';

export default function TemplatesPage() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <header className="border-b border-edge">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-[10px] bg-clay flex items-center justify-center">
              <Receipt size={16} className="text-cream" strokeWidth={2.5} />
            </div>
            <span className="font-display font-bold text-lg tracking-tight">
              invoizeme
            </span>
          </Link>
          <nav className="flex items-center gap-6 text-sm">
            <Link
              href="/templates"
              className="text-ink-soft hover:text-ink transition-colors"
            >
              Browse templates
            </Link>
            <Link
              href="/create"
              className="bg-ink text-cream px-4 py-2 rounded-[10px] hover:bg-clay transition-colors text-sm font-medium"
            >
              Create invoice
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 pt-16 pb-12 md:pt-20 md:pb-16 text-center">
        <h1 className="font-display font-bold text-4xl md:text-5xl tracking-tight mb-4">
          10 templates. Pick your favourite.
        </h1>
        <p className="text-ink-soft text-lg max-w-2xl mx-auto leading-relaxed">
          Each one designed for a different kind of work. Tap any template to
          start your invoice.
        </p>
      </section>

      {/* Gallery */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {templates.map((template) => {
            const Template = getTemplate(template.id).component;
            return (
              <div
                key={template.id}
                className="bg-white rounded-2xl border border-edge overflow-hidden hover:border-edge-strong transition-colors group"
              >
                <div className="h-[360px] bg-cream-dark overflow-hidden relative">
                  <div className="absolute inset-0">
                    <div
                      style={{
                        transform: 'scale(0.4)',
                        transformOrigin: 'top left',
                        width: '250%',
                        pointerEvents: 'none',
                      }}
                    >
                      <Template invoice={sampleInvoice} />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h2 className="font-display font-bold text-lg">
                    {template.name}
                  </h2>
                  <p className="text-sm text-ink-soft mt-1">{template.description}</p>
                  <Link
                    href={`/create?template=${template.id}`}
                    className="inline-block mt-4 text-sm font-medium text-clay hover:text-clay-dark transition-colors"
                  >
                    Use this template →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-edge mt-24">
        <div className="max-w-6xl mx-auto px-6 py-8 text-sm text-ink-faint">
          © 2026 invoizeme. Made in Aotearoa.
        </div>
      </footer>
    </div>
  );
}

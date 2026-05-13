import Link from 'next/link';
import { ArrowRight, Sparkles, Globe2, Receipt } from 'lucide-react';

export default function Home() {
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
      <section className="max-w-5xl mx-auto px-6 pt-24 pb-16 md:pt-32 md:pb-20 text-center">
        <div className="inline-flex items-center gap-2 bg-clay-soft text-clay-dark px-3 py-1.5 rounded-full text-sm font-medium mb-8">
          <Sparkles size={14} />
          Built for NZ, AU, UK & beyond
        </div>
        <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.05]">
          Beautiful invoices,
          <br />
          <span className="text-clay italic font-medium">written by AI.</span>
        </h1>
        <p className="text-lg md:text-xl text-ink-soft max-w-2xl mx-auto mb-10 leading-relaxed">
          Send polished invoices in minutes. AI helps you write line items and
          chase late payments — politely.
        </p>
        <Link
          href="/create"
          className="inline-flex items-center gap-2 bg-ink text-cream px-7 py-4 rounded-[12px] text-base font-medium hover:bg-clay transition-colors"
        >
          Create your first invoice
          <ArrowRight size={18} />
        </Link>
        <div className="mt-4 text-sm text-ink-faint">Free. No signup needed.</div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-10">
          <Feature
            icon={<Receipt size={20} />}
            title="Beautiful templates"
            body="Designed templates that make your business look polished, not amateur."
          />
          <Feature
            icon={<Sparkles size={20} />}
            title="AI does the writing"
            body='Type "fixed leaking tap, 2hr, $40 in parts" — get clean line items instantly.'
          />
          <Feature
            icon={<Globe2 size={20} />}
            title="Tax done right"
            body="GST, VAT, and sales tax — handled correctly for NZ, AU, UK, and US."
          />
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

function Feature({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  return (
    <div>
      <div className="inline-flex items-center justify-center w-10 h-10 bg-clay-soft text-clay-dark rounded-[10px] mb-4">
        {icon}
      </div>
      <h3 className="font-display font-bold text-lg mb-2 tracking-tight">
        {title}
      </h3>
      <p className="text-sm text-ink-soft leading-relaxed">{body}</p>
    </div>
  );
}
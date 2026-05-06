import { ModernMinimal } from '@/components/templates/ModernMinimal';
import { sampleInvoice } from '@/lib/sample-data';

export default function PreviewPage() {
  return (
    <div className="min-h-screen bg-neutral-100 py-12">
      <ModernMinimal invoice={sampleInvoice} />
    </div>
  );
}
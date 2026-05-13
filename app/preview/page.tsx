import { getTemplate } from '@/components/templates/registry';
import { sampleInvoice } from '@/lib/sample-data';

export default function PreviewPage() {
  return (
    <div className="min-h-screen bg-neutral-100 py-12">
      {(() => {
        const Template = getTemplate(sampleInvoice.templateId).component;
        return <Template invoice={sampleInvoice} />;
      })()}
    </div>
  );
}
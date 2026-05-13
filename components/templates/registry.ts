import { ComponentType } from 'react';
import { Invoice } from '@/types/invoice';
import { BoldHeader } from './BoldHeader';
import { ClassicLedger } from './ClassicLedger';
import { CompactReceipt } from './CompactReceipt';
import { ModernMinimal } from './ModernMinimal';

export interface TemplateMeta {
  id: string;
  name: string;
  description: string;
  component: ComponentType<{ invoice: Invoice }>;
}

export const templates: TemplateMeta[] = [
  {
    id: 'modern-minimal',
    name: 'Modern Minimal',
    description: 'Clean, contemporary design that works for any business',
    component: ModernMinimal,
  },
  {
    id: 'classic-ledger',
    name: 'Classic Ledger',
    description:
      'Traditional, formal — perfect for accountants and consultants',
    component: ClassicLedger,
  },
  {
    id: 'bold-header',
    name: 'Bold Header',
    description: 'Color-block header that pops — for designers and agencies',
    component: BoldHeader,
  },
  {
    id: 'compact-receipt',
    name: 'Compact Receipt',
    description: 'Narrow, mobile-friendly — for tradies and quick jobs',
    component: CompactReceipt,
  },
];

export function getTemplate(id: string): TemplateMeta {
  return templates.find((t) => t.id === id) ?? templates[0];
}

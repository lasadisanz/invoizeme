import { ComponentType } from 'react';
import { Invoice } from '@/types/invoice';
import { AtelierGeometric } from './AtelierGeometric';
import { BoldHeader } from './BoldHeader';
import { ClassicLedger } from './ClassicLedger';
import { CompactReceipt } from './CompactReceipt';
import { CorporateLetter } from './CorporateLetter';
import { EditorialNarrative } from './EditorialNarrative';
import { GardenSoft } from './GardenSoft';
import { ModernMinimal } from './ModernMinimal';
import { StripeFlow } from './StripeFlow';
import { TradesmanBold } from './TradesmanBold';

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
  {
    id: 'stripe-flow',
    name: 'Stripe Flow',
    description:
      'Ultra-clean tech-startup minimal — for devs and consultants',
    component: StripeFlow,
  },
  {
    id: 'editorial-narrative',
    name: 'Editorial Narrative',
    description: 'Magazine serif elegance — for writers and editors',
    component: EditorialNarrative,
  },
  {
    id: 'atelier-geometric',
    name: 'Atelier Geometric',
    description: 'Bauhaus color blocks — for designers and illustrators',
    component: AtelierGeometric,
  },
  {
    id: 'tradesman-bold',
    name: 'Tradesman Bold',
    description:
      'Job-card style with strong navy header — for builders and tradies',
    component: TradesmanBold,
  },
  {
    id: 'garden-soft',
    name: 'Garden Soft',
    description: 'Soft sage palette, rounded cards — for wellness and therapy',
    component: GardenSoft,
  },
  {
    id: 'corporate-letter',
    name: 'Corporate Letter',
    description: 'Letterhead-style formal — for consultants and advisors',
    component: CorporateLetter,
  },
];

export function getTemplate(id: string): TemplateMeta {
  return templates.find((t) => t.id === id) ?? templates[0];
}

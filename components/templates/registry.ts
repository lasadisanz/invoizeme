import { ComponentType } from 'react';
import { Invoice } from '@/types/invoice';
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
];

export function getTemplate(id: string): TemplateMeta {
  return templates.find((t) => t.id === id) ?? templates[0];
}

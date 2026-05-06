import { Invoice } from '@/types/invoice';

export function createEmptyInvoice(): Invoice {
  const today = new Date().toISOString().split('T')[0];
  const due = new Date();
  due.setDate(due.getDate() + 30);
  const dueDate = due.toISOString().split('T')[0];

  return {
    id: 'draft',
    userId: 'local',
    invoiceNumber: 'INV-001',
    status: 'draft',
    templateId: 'modern-minimal',
    business: {
      name: '',
      email: '',
      phone: '',
      address: '',
      taxId: '',
      taxIdLabel: 'GST Number',
    },
    client: {
      name: '',
      email: '',
      address: '',
    },
    issueDate: today,
    dueDate,
    lineItems: [
      { id: '1', description: '', quantity: 1, unitPrice: 0, taxRate: 15 },
    ],
    currency: 'NZD',
    taxMode: 'exclusive',
    notes: '',
    paymentTerms: '',
    subtotal: 0,
    taxTotal: 0,
    total: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}
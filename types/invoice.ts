export type Currency = 'NZD' | 'AUD' | 'GBP' | 'USD';
export type Region = 'NZ' | 'AU' | 'UK' | 'US';
export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'overdue';
export type TaxMode = 'inclusive' | 'exclusive' | 'none';

export interface BusinessProfile {
  name: string;
  email: string;
  phone?: string;
  address: string;
  taxId?: string;
  taxIdLabel?: string;
  logoUrl?: string;
}

export interface ClientProfile {
  name: string;
  email?: string;
  address?: string;
  taxId?: string;
}

export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  taxRate: number;
}

export interface Invoice {
  id: string;
  userId: string;
  invoiceNumber: string;
  status: InvoiceStatus;
  templateId: string;
  business: BusinessProfile;
  client: ClientProfile;
  issueDate: string;
  dueDate?: string;
  lineItems: LineItem[];
  currency: Currency;
  taxMode: TaxMode;
  notes?: string;
  paymentTerms?: string;
  subtotal: number;
  taxTotal: number;
  total: number;
  createdAt: string;
  updatedAt: string;
}
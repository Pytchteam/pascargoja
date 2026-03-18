export interface Article {
  id: string;
  slug: string;
  title: string;
  category: 'Basics' | 'Barrel' | 'Business' | 'China' | 'Documentation' | 'Fees' | 'Updates';
  excerpt: string;
  content: string;
  publishedAt: string;
  author: string;
}

export interface DictionaryTerm {
  term: string;
  definition: string;
  whyItMatters: string;
  relatedSlug?: string;
}

export interface QuoteFormData {
  segment: 'barrel' | 'business' | 'china' | 'complex';
  origin: string;
  destination: string;
  category: string;
  timeline: string;
  name: string;
  phone: string;
  email: string;
  whatsapp: string;
  notes: string;
}

export interface TrackingStep {
  id: string;
  label: string;
  description: string;
  status: 'pending' | 'current' | 'completed';
  date?: string;
}

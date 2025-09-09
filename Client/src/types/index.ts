export interface Plan {
  id: string;
  title: string;
  subtitle: string;
  features: string[];
}

export interface Testimonial {
  id: number;
  name: string;
  company: string;
  image: string;
  content: string;
  rating: number;
}

export interface FormData {
  fullName: string;
  companyName: string;
  taxId: string;
  phone: string;
  whatsapp: string;
  googlePageLink: string;
  acceptTerms: boolean;
}
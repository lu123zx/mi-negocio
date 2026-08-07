export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  bullets: string[];
  iconName: string;
}

export interface PlanItem {
  id: string;
  name: string;
  price: string;
  teamSize: string;
  description: string;
  highlighted?: boolean;
  features: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  location: string;
  initials: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ContactFormData {
  nombre: string;
  empresa: string;
  equipos: string;
  telefono: string;
  correo: string;
  mensaje: string;
}

export interface FormErrors {
  nombre?: string;
  empresa?: string;
  equipos?: string;
  telefono?: string;
  correo?: string;
  mensaje?: string;
}

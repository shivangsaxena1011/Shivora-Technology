export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  key: "linkedin" | "instagram" | "github";
}

export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  summary: string;
  businessProblem: string;
  deliverables: string[];
  idealFor: string[];
  startingPriceInr: number;
  estimatedTimeline: string;
}

export interface ProjectConcept {
  slug: string;
  title: string;
  category: "Websites" | "Dashboards" | "Hospitality";
  badge: "CONCEPT DEMONSTRATION";
  tagline: string;
  problem: string;
  solution: string;
  technologies: string[];
  outcomes: string[];
  keyFeatures: string[];
  previewType: "eduflow" | "stockpilot" | "tablecraft";
}

export interface PricingTier {
  id: string;
  name: string;
  startingPrice: string;
  summary: string;
  highlights: string[];
  idealFor: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface IndustryItem {
  title: string;
  problem: string;
  solution: string;
  iconName:
    | "GraduationCap"
    | "Stethoscope"
    | "UtensilsCrossed"
    | "ShoppingBag"
    | "Building2"
    | "Briefcase";
}

export interface ContactFormData {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  service: string;
  budgetRange: string;
  description: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;

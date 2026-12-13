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
  slug: string;
  code: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  businessBenefits: string[];
  deliverables: string[];
  idealFor: string[];
  useCases: string[];
}

export interface SolutionBlueprint {
  id: string;
  category: "Web Platforms" | "AI & Automation" | "Custom Software" | "Dashboards & APIs";
  title: string;
  problem: string;
  solution: string;
  capabilities: string[];
  relatedServiceSlug: string;
}

export interface IndustryItem {
  slug: string;
  title: string;
  challenge: string;
  howWeHelp: string;
  recommendedSolutions: string[];
  iconName:
    | "Building2"
    | "Rocket"
    | "Store"
    | "GraduationCap"
    | "BookOpen"
    | "Briefcase"
    | "ShoppingBag"
    | "Wrench"
    | "Layers";
}

export interface ProcessStep {
  step: string;
  title: string;
  summary: string;
  details: string;
  outputs: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ProjectInquiryInput {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  businessType: string;
  requiredService: string;
  projectDescription: string;
  expectedTimeline: string;
  approximateBudget?: string;
  referenceWebsite?: string;
  // Anti-spam fields
  companyWebsiteConfirm?: string;
  formStartedAt?: number;
}

export type ProjectInquiryErrors = Partial<
  Record<keyof ProjectInquiryInput | "form", string>
>;

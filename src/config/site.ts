import type { FaqItem, IndustryItem, NavItem, ProcessStep, SocialLink } from "@/types";

/**
 * Centralized site configuration for SHIVORA Technologies.
 * All public contact and social endpoints are optional and configured via environment variables.
 */
export const siteConfig = {
  name: "SHIVORA Technologies",
  shortName: "SHIVORA",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://shivoratechnologies.com",
  positioning: "We Build Digital Solutions That Move Your Business Forward.",
  heroHeadline: "Your Business Deserves Smarter Technology.",
  heroSubheadline:
    "From powerful websites to intelligent AI automation, SHIVORA Technologies builds digital solutions that simplify operations, improve efficiency, and help businesses grow.",
  description:
    "SHIVORA Technologies is a B2B digital solutions agency building websites, custom software, AI workflow automation, business dashboards, and API integrations for businesses, startups, and organizations.",
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
  },
  socialLinks: [
    {
      label: "LinkedIn",
      key: "linkedin",
      href: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
    },
    {
      label: "Instagram",
      key: "instagram",
      href: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
    },
    {
      label: "GitHub",
      key: "github",
      href: process.env.NEXT_PUBLIC_GITHUB_URL || "",
    },
  ] satisfies SocialLink[],
  navigation: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Solutions", href: "/solutions" },
    { label: "Industries", href: "/industries" },
    { label: "Process", href: "/process" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  footerLinks: [
    { label: "Start Your Project", href: "/start-your-project" },
    { label: "FAQ", href: "/faq" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms" },
  ] satisfies NavItem[],
  businessTypes: [
    "Small & Medium Business",
    "Startup",
    "Local Business",
    "Coaching Institute",
    "Educational Organization",
    "Entrepreneur / Founder",
    "Retail Business",
    "Service Provider",
    "Growing Organization",
    "Other",
  ],
  timelines: [
    "Immediate (1–2 weeks)",
    "Standard (3–6 weeks)",
    "Flexible (1–3 months)",
    "Ongoing / Retainer",
    "Not sure yet — need consultation",
  ],
  budgetOptions: [
    "Under ₹15,000",
    "₹15,000 – ₹35,000",
    "₹35,000 – ₹75,000",
    "₹75,000+",
    "Prefer to discuss after scoping",
  ],
  exampleProjectPrompts: [
    "I need a website for my coaching institute.",
    "I want to automate my business operations.",
    "I need a custom dashboard for managing company data.",
    "I want an AI chatbot for customer support.",
    "I need a complete business management application.",
  ],
};

export const processSteps: ProcessStep[] = [
  {
    step: "Step 1",
    title: "Understand Your Business",
    summary: "We understand the customer's requirements and business problems.",
    details:
      "Before recommending any tool or interface, we study your daily workflow, customer journey, manual bottlenecks, and operational goals.",
    outputs: ["Requirement summary", "Pain-point mapping", "Scope boundaries"],
  },
  {
    step: "Step 2",
    title: "Plan the Solution",
    summary:
      "We identify the appropriate technology and prepare a project roadmap.",
    details:
      "We select maintainable technologies, define data models and integrations, and outline clear milestones so expectations stay aligned.",
    outputs: ["Architecture plan", "Milestone roadmap", "Clear deliverable list"],
  },
  {
    step: "Step 3",
    title: "Design & Development",
    summary:
      "We design and develop the solution according to agreed requirements.",
    details:
      "We craft responsive interfaces, structured backends, AI workflows, and dashboards iteratively—sharing tangible progress along the way.",
    outputs: ["UI/UX implementation", "Core system & API build", "Automation setup"],
  },
  {
    step: "Step 4",
    title: "Testing & Delivery",
    summary: "We test the solution, fix issues, and prepare deployment.",
    details:
      "Every form, integration, mobile layout, and edge case is verified before production launch and structured team handover.",
    outputs: ["QA & cross-device checks", "Production deployment", "Team walkthrough"],
  },
  {
    step: "Step 5",
    title: "Ongoing Support",
    summary:
      "We provide maintenance and technical assistance according to the agreed scope.",
    details:
      "As your business evolves, we remain available for updates, performance tuning, security patches, and incremental feature additions.",
    outputs: ["Routine maintenance", "Performance checks", "Technical consulting"],
  },
];

export const industriesData: IndustryItem[] = [
  {
    slug: "small-medium-businesses",
    title: "Small & Medium Businesses",
    challenge:
      "Growing SMBs often outgrow spreadsheets and disconnected WhatsApp threads, losing visibility over leads, invoices, and team tasks.",
    howWeHelp:
      "We build credible company websites, unified enquiry pipelines, and lightweight internal portals tailored to your daily operations.",
    recommendedSolutions: ["Business Websites", "Lead Automation", "Custom CRM"],
    iconName: "Building2",
  },
  {
    slug: "startups",
    title: "Startups",
    challenge:
      "Early-stage teams need to launch reliable web platforms and automated onboarding fast without over-engineering or technical debt.",
    howWeHelp:
      "We engineer conversion-focused launch websites, MVP web applications, and API-connected operational workflows.",
    recommendedSolutions: ["Custom Web Platforms", "API Integrations", "MVP Dashboards"],
    iconName: "Rocket",
  },
  {
    slug: "local-businesses",
    title: "Local Businesses",
    challenge:
      "Local service brands often rely exclusively on word-of-mouth or third-party directories without owning their digital presence.",
    howWeHelp:
      "We create fast, mobile-first websites with clear service breakdowns, booking requests, and automated customer notifications.",
    recommendedSolutions: ["Business Websites", "Booking Systems", "Customer Support Automation"],
    iconName: "Store",
  },
  {
    slug: "coaching-institutes",
    title: "Coaching Institutes",
    challenge:
      "Institutes lose prospective admissions when course details, batch timings, and enquiry handling are trapped in static PDFs and manual follow-ups.",
    howWeHelp:
      "We deliver structured course & batch websites, admission enquiry automation, and student/fee management tools.",
    recommendedSolutions: ["Educational Websites", "Lead Management Automation", "Student Portals"],
    iconName: "GraduationCap",
  },
  {
    slug: "educational-organizations",
    title: "Educational Organizations",
    challenge:
      "Schools, academies, and training centers struggle to coordinate notices, parent enquiries, and administrative records across departments.",
    howWeHelp:
      "We build organized web portals, structured notice systems, and administrative dashboards that simplify staff coordination.",
    recommendedSolutions: ["Educational Portals", "Admin Dashboards", "Document Workflows"],
    iconName: "BookOpen",
  },
  {
    slug: "entrepreneurs",
    title: "Entrepreneurs",
    challenge:
      "Founders and solo operators spend too many hours on repetitive administrative tasks instead of product delivery and client growth.",
    howWeHelp:
      "We automate repetitive scheduling, lead capture, and reporting so small teams operate with greater leverage.",
    recommendedSolutions: ["Landing Pages", "Workflow Automation", "AI Assistants"],
    iconName: "Briefcase",
  },
  {
    slug: "retail-businesses",
    title: "Retail Businesses",
    challenge:
      "Retail stores and distributors face stock discrepancies and slow reporting when inventory and sales live in separate files.",
    howWeHelp:
      "We build e-commerce storefronts, inventory tracking dashboards, and Excel/CSV management portals.",
    recommendedSolutions: ["E-commerce Websites", "Inventory Management", "Sales Dashboards"],
    iconName: "ShoppingBag",
  },
  {
    slug: "service-providers",
    title: "Service Providers",
    challenge:
      "Clinics, consultants, agencies, and repair firms lose bookings when appointment requests and client updates are handled manually.",
    howWeHelp:
      "We implement booking and appointment systems, client portals, and automated reminder workflows.",
    recommendedSolutions: ["Appointment Systems", "CRM Applications", "Communication Integrations"],
    iconName: "Wrench",
  },
  {
    slug: "growing-organizations",
    title: "Growing Organizations",
    challenge:
      "Expanding teams need disparate tools—billing, databases, and reporting—to communicate reliably without manual data entry.",
    howWeHelp:
      "We design custom ERP-style applications, third-party API integrations, and executive performance dashboards.",
    recommendedSolutions: ["ERP-Style Applications", "API Integrations", "Reporting Systems"],
    iconName: "Layers",
  },
];

export const whyShivoraPoints = [
  {
    title: "Business-First Engineering",
    description:
      "We start by understanding your operational bottleneck so every feature serves a clear business purpose—never bloated technology for its own sake.",
  },
  {
    title: "Practical AI & Automation",
    description:
      "We apply AI and workflow automation where they genuinely save hours: lead routing, customer support triage, document processing, and data syncing.",
  },
  {
    title: "Built to Match Your Workflow",
    description:
      "Instead of forcing your team into rigid templates, we tailor interfaces, dashboards, and internal tools around how your business actually operates.",
  },
  {
    title: "Transparent Communication",
    description:
      "You receive clear scope definitions, honest technical recommendations, and structured milestone updates from discovery through deployment.",
  },
  {
    title: "Reliable, Maintainable Code",
    description:
      "We build on modern, widely supported web standards with clean architecture, input validation, and responsive performance across devices.",
  },
  {
    title: "Ongoing Technical Partnership",
    description:
      "Launch is not the finish line—we provide structured handover, documentation, and ongoing support aligned with your agreed scope.",
  },
];

export const faqItems: FaqItem[] = [
  {
    question: "What kind of businesses does SHIVORA Technologies work with?",
    answer:
      "We work with small and medium-sized businesses, startups, local businesses, coaching institutes, educational organizations, entrepreneurs, retail businesses, and service providers looking to modernize their websites, automate workflows, or build custom software.",
  },
  {
    question: "How is SHIVORA different from a generic template agency?",
    answer:
      "We focus on solving real operational problems—not just delivering static pages. Whether you need a high-converting website, an AI-powered lead workflow, or a custom internal dashboard, we engineer systems tailored to your business workflow.",
  },
  {
    question: "Can you integrate AI and automation into our existing tools?",
    answer:
      "Yes. Through our AI & Workflow Automation and API & System Integration services, we connect forms, spreadsheets, CRMs, communication channels, and AI models to reduce repetitive manual work.",
  },
  {
    question: "Do you build custom software like CRMs, inventory tools, or booking systems?",
    answer:
      "Yes. We design and build custom web applications—including CRM systems, inventory trackers, appointment scheduling tools, employee portals, and ERP-style internal management systems.",
  },
  {
    question: "What happens after I submit a project inquiry?",
    answer:
      "Your inquiry is validated, securely recorded in our system with a unique reference ID, and reviewed by our team. We then schedule a discovery conversation to understand your goals and prepare a clear roadmap and proposal.",
  },
  {
    question: "Can you upgrade or maintain an existing website or software system?",
    answer:
      "Yes. Through our Technical Support & Digital Consulting service, we assist with performance optimization, bug resolution, architecture upgrades, deployment assistance, and ongoing maintenance.",
  },
  {
    question: "How are timelines and pricing determined?",
    answer:
      "Every project is scoped individually after discovery based on complexity, features, integrations, and timeline. Once requirements are clear, we provide a transparent written proposal with milestones before development begins.",
  },
  {
    question: "Who owns the website, domain, and custom software once completed?",
    answer:
      "Ownership, licensing, domain registration, and third-party hosting responsibilities are clearly defined in the agreed project proposal so there is full transparency from day one.",
  },
];

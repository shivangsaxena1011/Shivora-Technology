import type {
  FaqItem,
  IndustryItem,
  NavItem,
  PricingTier,
  SocialLink,
} from "@/types";

/**
 * Centralized site configuration for SHIVORA Technologies.
 * Update environment variables or values below to customize contact endpoints and social profiles.
 */
export const siteConfig = {
  name: "SHIVORA Technologies",
  shortName: "SHIVORA",
  parentOrg: "Youth Forge",
  parentBadge: "A YOUTH FORGE COMPANY",
  ecosystemNote: "Part of the Youth Forge ecosystem.",
  tagline: "Transforming Ideas Into Technology.",
  secondaryTagline:
    "Web Development • Software • Automation • Digital Solutions",
  editorialTagline: "We turn business ideas into digital reality.",
  description:
    "SHIVORA Technologies is a digital solutions and software development studio under the Youth Forge ecosystem, helping businesses in Bhopal, Madhya Pradesh, and across India build websites, custom software, dashboards, and automation systems.",
  location: {
    city: "Bhopal",
    state: "Madhya Pradesh",
    country: "India",
    display: "Bhopal, Madhya Pradesh, India",
  },
  contact: {
    // Configure via NEXT_PUBLIC_WHATSAPP_NUMBER (international format without +, e.g. 9198XXXXXXXX)
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
    // Configure via NEXT_PUBLIC_CONTACT_EMAIL
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
    // Configure via NEXT_PUBLIC_PHONE_DISPLAY
    phoneDisplay: process.env.NEXT_PUBLIC_PHONE_DISPLAY || "",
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
    { label: "Our Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Process", href: "/process" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  legalLinks: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms" },
  ] satisfies NavItem[],
  budgetRanges: [
    "₹3,999 – ₹7,999 (Launch)",
    "₹8,000 – ₹14,999 (Business / Pro)",
    "₹15,000 – ₹25,000 (Advanced / Dashboard)",
    "₹25,000+ (Custom Software / Automation)",
    "Not sure yet — need guidance",
  ],
};

export const capabilitiesIntro = [
  {
    code: "01",
    title: "Digital Experiences",
    description:
      "Fast, clear, conversion-focused websites that represent your business credibly and make it effortless for customers to reach you.",
  },
  {
    code: "02",
    title: "Business Systems",
    description:
      "Structured dashboards, enquiry trackers, and internal portals that replace scattered spreadsheets and manual follow-ups.",
  },
  {
    code: "03",
    title: "Intelligent Solutions",
    description:
      "Practical workflow automation and software integrations tailored to how your team actually operates every day.",
  },
];

export const pipelineSteps = [
  {
    step: "01",
    label: "BUSINESS PROBLEM",
    detail: "Identify manual bottlenecks, lost enquiries, or unclear digital presence.",
  },
  {
    step: "02",
    label: "DISCOVERY",
    detail: "Map workflows, user needs, constraints, and measurable outcomes.",
  },
  {
    step: "03",
    label: "DESIGN",
    detail: "Architect clean interfaces, data structures, and responsive journeys.",
  },
  {
    step: "04",
    label: "ENGINEERING",
    detail: "Build modular, maintainable code with performance and reliability built in.",
  },
  {
    step: "05",
    label: "DIGITAL SOLUTION",
    detail: "Deploy, hand over documentation, and support ongoing growth.",
  },
];

export const industriesData: IndustryItem[] = [
  {
    title: "Education",
    problem:
      "Coaching institutes and schools often lose prospective admissions because course details, fee structures, and enquiry forms are buried in PDFs or WhatsApp chats.",
    solution:
      "Structured course portals, admission enquiry capture, and batch information hubs.",
    iconName: "GraduationCap",
  },
  {
    title: "Healthcare",
    problem:
      "Clinics and diagnostic centers struggle with unorganized appointment requests, unclear timings, and repetitive patient phone queries.",
    solution:
      "Clean clinic websites with doctor schedules, service clarity, and streamlined appointment booking requests.",
    iconName: "Stethoscope",
  },
  {
    title: "Food & Hospitality",
    problem:
      "Restaurants and cafes rely solely on third-party aggregators and lack a direct channel for table enquiries, catering requests, and brand storytelling.",
    solution:
      "Editorial digital menus, direct table/event enquiry flows, and location-ready web experiences.",
    iconName: "UtensilsCrossed",
  },
  {
    title: "Retail & Commerce",
    problem:
      "Local shops and distributors track stock, supplier orders, and daily sales across disconnected notebooks and Excel sheets.",
    solution:
      "Centralized inventory dashboards, CSV/Excel import portals, and low-stock alert workflows.",
    iconName: "ShoppingBag",
  },
  {
    title: "Real Estate",
    problem:
      "Property agencies lose high-intent leads when project listings are slow to load on mobile or lack structured site-visit scheduling.",
    solution:
      "Fast property showcase websites with filterable listings and instant WhatsApp/email lead routing.",
    iconName: "Building2",
  },
  {
    title: "Startups & Professional Services",
    problem:
      "Consultants, agencies, and early-stage founders need credible digital launches and internal tools without enterprise overhead.",
    solution:
      "Focused MVPs, custom CRMs, and scalable web platforms built for clarity and speed.",
    iconName: "Briefcase",
  },
];

export const whyShivoraPoints = [
  {
    title: "Business-first approach",
    description:
      "Every interface and line of code starts with the operational problem you are trying to solve—not unnecessary visual clutter.",
  },
  {
    title: "Custom-built solutions",
    description:
      "We tailor layouts, workflows, and data structures to match how your business works rather than forcing rigid templates.",
  },
  {
    title: "Responsive experiences",
    description:
      "Designed mobile-first so customers on phones, tablets, and desktops get fast, legible, and reliable interactions.",
  },
  {
    title: "Clear communication",
    description:
      "Plain-language scopes, realistic timelines, and regular progress checkpoints from initial discovery to launch.",
  },
  {
    title: "Maintainable development",
    description:
      "Clean, modular architecture that your team can update, extend, and scale without starting over.",
  },
  {
    title: "Transparent project delivery",
    description:
      "Upfront clarity on deliverables, third-party costs, and handover—with no hidden lock-ins.",
  },
];

export const processSteps = [
  {
    step: "01",
    title: "DISCOVER",
    subtitle: "Understand the business and its requirements.",
    description:
      "We examine your current workflow, target audience, bottlenecks, and goals to define a practical scope.",
  },
  {
    step: "02",
    title: "DESIGN",
    subtitle: "Plan the experience and solution architecture.",
    description:
      "We structure the information hierarchy, user journeys, visual direction, and technical blueprint before writing production code.",
  },
  {
    step: "03",
    title: "DEVELOP",
    subtitle: "Build, test and refine the solution.",
    description:
      "We engineer the frontend, business logic, and integrations iteratively—verifying responsiveness, accessibility, and edge cases.",
  },
  {
    step: "04",
    title: "DEPLOY",
    subtitle: "Launch, hand over and support the solution.",
    description:
      "We ship to production, walk your team through how everything works, and remain available for maintenance and future iterations.",
  },
];

export const pricingTiers: PricingTier[] = [
  {
    id: "launch",
    name: "LAUNCH",
    startingPrice: "₹3,999",
    summary: "Single-page business website.",
    idealFor: "Local businesses, clinics, and independent professionals",
    highlights: [
      "Clean single-page responsive layout",
      "Service overview & clear call-to-action",
      "WhatsApp & direct contact integration",
      "Mobile-first performance & basic SEO setup",
    ],
  },
  {
    id: "business",
    name: "BUSINESS",
    startingPrice: "₹7,999",
    summary: "Professional business website.",
    idealFor: "Growing businesses, coaching institutes, and service firms",
    highlights: [
      "Multi-section structured brand presence",
      "Custom visual direction & interactive UI",
      "Enquiry capture & WhatsApp lead formatting",
      "Search-ready metadata & speed optimization",
    ],
  },
  {
    id: "professional",
    name: "PROFESSIONAL",
    startingPrice: "₹12,999",
    summary: "Multi-page website and advanced features.",
    idealFor: "Established brands, real estate, and multi-service companies",
    highlights: [
      "Dedicated pages for services, work & about",
      "Filterable catalogs, galleries, or portals",
      "Enhanced motion & interactive components",
      "Analytics-ready structure & launch handover",
    ],
  },
  {
    id: "custom-systems",
    name: "CUSTOM SYSTEMS",
    startingPrice: "₹19,999",
    summary: "Dashboards and custom business applications.",
    idealFor: "Operations-heavy teams needing software or automation",
    highlights: [
      "Custom dashboards, CRM, or inventory portals",
      "CSV/Excel workflows & process automation",
      "Role-aware interfaces & structured data views",
      "Tailored architecture & ongoing support options",
    ],
  },
];

export const faqItems: FaqItem[] = [
  {
    question: "What services does SHIVORA Technologies offer?",
    answer:
      "SHIVORA Technologies offers website development, interactive business dashboards, custom business software (such as CRMs, appointment systems, and enquiry portals), workflow automation, and ongoing digital maintenance and support.",
  },
  {
    question: "Can you create a website for a small business?",
    answer:
      "Yes. We work with local businesses, coaching institutes, clinics, restaurants, retail shops, and independent service providers across Bhopal, Madhya Pradesh, and India—starting with focused Launch packages designed for clarity and real customer enquiries.",
  },
  {
    question: "Do you build custom dashboards?",
    answer:
      "Yes. We design and build business dashboards that turn scattered spreadsheets, CSV exports, and daily operational records into clear, interactive views for sales, inventory, and reporting.",
  },
  {
    question: "How much does website development cost?",
    answer:
      "Indicative packages start at ₹3,999 for a single-page Launch website, ₹7,999 for a Business website, ₹12,999 for a multi-page Professional site, and ₹19,999 for Custom Systems. Final pricing depends on your exact scope, features, and integrations.",
  },
  {
    question: "Who pays for domain and hosting?",
    answer:
      "Domain registration, paid hosting plans, premium third-party APIs, and external integrations are billed separately by the respective providers unless explicitly included in your written project proposal. We help you choose cost-effective options registered in your own name.",
  },
  {
    question: "Can you update an existing website?",
    answer:
      "Yes. We can audit, redesign, fix bugs, improve mobile responsiveness, or add new sections and enquiry workflows to an existing website depending on its current codebase.",
  },
  {
    question: "Do you provide maintenance?",
    answer:
      "Yes. Through our Digital Support service, we offer ongoing website maintenance, content updates, performance checks, bug fixes, and technical support so your systems stay reliable after launch.",
  },
  {
    question: "How can I start a project?",
    answer:
      "Use the Contact page to share your business name, required service, and a brief description of what you want to build. You can send the formatted enquiry directly via WhatsApp or email, and we will schedule a discovery discussion.",
  },
];

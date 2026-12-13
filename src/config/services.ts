import type { ServiceItem } from "@/types";

export const servicesData: ServiceItem[] = [
  {
    slug: "website-development",
    code: "01",
    title: "Website Development",
    shortTitle: "Websites",
    tagline:
      "High-clarity websites and web platforms built for credibility, speed, and conversion.",
    summary:
      "We design and engineer fast, responsive websites—from focused landing pages and business websites to e-commerce storefronts, educational portals, and custom web platforms.",
    businessBenefits: [
      "Present your business professionally across mobile and desktop devices",
      "Convert visitors into qualified enquiries with clear calls-to-action",
      "Load quickly with clean SEO architecture and accessible markup",
    ],
    deliverables: [
      "Business websites",
      "Landing pages",
      "Portfolio websites",
      "E-commerce websites",
      "Educational websites",
      "Custom web platforms",
    ],
    idealFor: [
      "SMBs & local service brands",
      "Coaching institutes & educational organizations",
      "Startups & retail storefronts",
    ],
    useCases: [
      "Multi-page corporate or agency presence with enquiry capture",
      "Course & admissions website for coaching institutes",
      "Product catalog or direct-to-customer e-commerce storefront",
    ],
  },
  {
    slug: "ai-workflow-automation",
    code: "02",
    title: "AI & Workflow Automation",
    shortTitle: "AI & Automation",
    tagline:
      "Practical AI workflows and process automation that eliminate repetitive manual tasks.",
    summary:
      "We build AI-powered workflows and operational automations that handle lead routing, customer support triage, document parsing, and repetitive data tasks reliably.",
    businessBenefits: [
      "Save hours of manual data entry and follow-up work each week",
      "Respond to customer enquiries faster and more consistently",
      "Reduce human errors across multi-step operational workflows",
    ],
    deliverables: [
      "AI-powered business workflows",
      "Customer support automation",
      "Lead management automation",
      "Document processing",
      "Data processing automation",
      "Repetitive task automation",
      "AI integrations",
    ],
    idealFor: [
      "High-enquiry service businesses",
      "Coaching institutes & admissions teams",
      "Operations-heavy startups & SMBs",
    ],
    useCases: [
      "AI-assisted customer support knowledge assistant for website visitors",
      "Automated lead capture, qualification, and instant team notifications",
      "Automated extraction and structuring of invoices, forms, or PDFs",
    ],
  },
  {
    slug: "custom-software-development",
    code: "03",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    tagline:
      "Purpose-built business applications designed around your exact operational rules.",
    summary:
      "When off-the-shelf tools force awkward workarounds, we build custom CRMs, ERP-style internal systems, inventory trackers, booking portals, and team applications.",
    businessBenefits: [
      "Replace scattered spreadsheets with one unified source of truth",
      "Tailor user roles, approvals, and fields to your real process",
      "Avoid recurring per-seat SaaS bloat for features you do not use",
    ],
    deliverables: [
      "Business management systems",
      "CRM systems",
      "ERP-style applications",
      "Inventory management",
      "Employee management",
      "Booking and appointment systems",
      "Custom web applications",
    ],
    idealFor: [
      "Growing organizations & multi-team SMBs",
      "Retail & distribution businesses",
      "Clinics, consultants & booking-driven services",
    ],
    useCases: [
      "Internal CRM & follow-up portal for sales and admissions teams",
      "Appointment scheduling and client intake system for service providers",
      "Inventory, vendor, and employee operations platform",
    ],
  },
  {
    slug: "business-dashboards-analytics",
    code: "04",
    title: "Business Dashboards & Analytics",
    shortTitle: "Dashboards",
    tagline:
      "Turn raw spreadsheets and operational records into clear, actionable intelligence.",
    summary:
      "We transform scattered sales logs, Excel/CSV exports, and database records into interactive dashboards and structured reporting platforms for confident decision-making.",
    businessBenefits: [
      "Monitor sales, operations, and trends at a glance without manual formulas",
      "Import, validate, and manage Excel/CSV datasets cleanly",
      "Generate consistent reports for leadership and team reviews",
    ],
    deliverables: [
      "Sales dashboards",
      "Business performance dashboards",
      "Data visualization",
      "Reporting systems",
      "Excel/CSV data management platforms",
      "Custom analytics solutions",
    ],
    idealFor: [
      "Retailers, distributors & e-commerce operators",
      "Founders & operations managers",
      "Multi-branch institutes & service firms",
    ],
    useCases: [
      "Executive revenue, conversion, and operational performance portal",
      "Excel/CSV upload portal with automated validation and charts",
      "Branch-wise reporting dashboard for multi-location organizations",
    ],
  },
  {
    slug: "api-system-integration",
    code: "05",
    title: "API & System Integration",
    shortTitle: "API Integration",
    tagline:
      "Connect your websites, payment gateways, databases, and third-party tools seamlessly.",
    summary:
      "We bridge disconnected software systems through reliable API integrations, payment gateways, messaging channels, and database synchronization.",
    businessBenefits: [
      "Eliminate double-entry between your website, billing, and internal tools",
      "Enable secure online payments and automated communication triggers",
      "Keep customer and operational data synchronized across platforms",
    ],
    deliverables: [
      "Third-party API integration",
      "Payment gateway integration",
      "Communication integrations",
      "Database integrations",
      "Existing software integrations",
    ],
    idealFor: [
      "E-commerce & online service businesses",
      "Startups connecting external SaaS & payment APIs",
      "Organizations modernizing legacy databases",
    ],
    useCases: [
      "Integrating checkout & payment verification into a web platform",
      "Connecting website enquiry forms with CRM, email, and team alerts",
      "Syncing existing operational databases with modern web dashboards",
    ],
  },
  {
    slug: "technical-support-consulting",
    code: "06",
    title: "Technical Support & Digital Consulting",
    shortTitle: "Support & Consulting",
    tagline:
      "Reliable maintenance, performance optimization, and clear technical guidance.",
    summary:
      "We help businesses plan digital transformation realistically and keep existing websites and applications fast, secure, and well-maintained.",
    businessBenefits: [
      "Make informed technology choices before investing in full builds",
      "Keep production websites updated, fast, and dependable",
      "Get practical troubleshooting and deployment assistance when needed",
    ],
    deliverables: [
      "Technical consultation",
      "Website maintenance",
      "Performance optimization",
      "Deployment assistance",
      "Digital transformation guidance",
    ],
    idealFor: [
      "Organizations planning a digital upgrade",
      "Businesses with slow or outdated websites",
      "Teams needing dependable post-launch maintenance",
    ],
    useCases: [
      "Architecture audit and roadmap before building custom software",
      "Core Web Vitals, SEO, and speed optimization for existing websites",
      "Ongoing updates, backups, and technical support retainers",
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesData.find((service) => service.slug === slug);
}

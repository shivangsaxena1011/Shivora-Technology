import type { SolutionBlueprint } from "@/types";

export const solutionBlueprints: SolutionBlueprint[] = [
  {
    id: "ai-support-lead-engine",
    category: "AI & Automation",
    title: "AI Customer Support & Lead Qualification",
    problem:
      "Businesses miss high-intent enquiries outside working hours or spend hours answering the same repetitive questions.",
    solution:
      "An AI-assisted support and intake workflow trained on your approved business knowledge that answers common queries and routes qualified leads to your team.",
    capabilities: [
      "Context-aware FAQ & service guidance",
      "Structured lead capture & intent tagging",
      "Instant email, CRM, or webhook routing",
    ],
    relatedServiceSlug: "ai-workflow-automation",
  },
  {
    id: "custom-crm-operations",
    category: "Custom Software",
    title: "Custom CRM & Business Management Portal",
    problem:
      "Tracking enquiries, follow-ups, client records, and internal tasks across scattered spreadsheets causes missed deadlines.",
    solution:
      "A unified web-based management application tailored to your team's pipeline stages, role permissions, and daily reporting needs.",
    capabilities: [
      "Pipeline & enquiry lifecycle tracking",
      "Role-based team access & activity logs",
      "Automated follow-up reminders",
    ],
    relatedServiceSlug: "custom-software-development",
  },
  {
    id: "excel-csv-analytics-hub",
    category: "Dashboards & APIs",
    title: "Excel / CSV Data & Sales Analytics Platform",
    problem:
      "Decision-makers waste hours manually merging CSV exports and spreadsheets to understand sales, inventory, or branch performance.",
    solution:
      "An interactive reporting dashboard with structured CSV/Excel ingestion, validation rules, visual KPIs, and exportable summaries.",
    capabilities: [
      "Guided Excel & CSV upload validation",
      "Interactive sales & inventory charts",
      "Filterable period & category breakdowns",
    ],
    relatedServiceSlug: "business-dashboards-analytics",
  },
  {
    id: "institute-digital-ecosystem",
    category: "Web Platforms",
    title: "Coaching Institute & Education Platform",
    problem:
      "Prospective students struggle to compare courses and schedules while staff manually re-enter admission enquiries.",
    solution:
      "A modern educational website paired with structured course explorers, admission intake forms, and automated enquiry management.",
    capabilities: [
      "Course, batch & faculty structure",
      "Automated admission enquiry routing",
      "Mobile-first speed & clear SEO",
    ],
    relatedServiceSlug: "website-development",
  },
  {
    id: "booking-appointment-system",
    category: "Custom Software",
    title: "Booking, Appointment & Client Intake System",
    problem:
      "Phone-only scheduling leads to double bookings, unclear availability, and forgotten appointment confirmations.",
    solution:
      "A custom scheduling and intake portal integrated with calendar rules, payment options, and automated customer notifications.",
    capabilities: [
      "Slot availability & service selection",
      "Automated confirmation & reminder triggers",
      "Centralized staff schedule view",
    ],
    relatedServiceSlug: "custom-software-development",
  },
  {
    id: "payment-api-sync",
    category: "Dashboards & APIs",
    title: "Payment Gateway & Multi-System API Bridge",
    problem:
      "Disconnected website forms, payment processors, and accounting or database systems force manual reconciliation.",
    solution:
      "Reliable middleware and API integrations that verify payments, sync database records, and trigger downstream workflows automatically.",
    capabilities: [
      "Payment gateway & webhook verification",
      "Bi-directional database & CRM sync",
      "Error logging & retry resilience",
    ],
    relatedServiceSlug: "api-system-integration",
  },
];

export const aiCapabilitiesHighlights = [
  {
    title: "AI-Powered Business Workflows",
    description:
      "Connect intake forms, documents, and internal databases with structured AI steps that classify, summarize, and route work automatically.",
  },
  {
    title: "Customer Support Automation",
    description:
      "Deploy guided AI assistants grounded in your verified policies and service catalog to answer routine questions around the clock.",
  },
  {
    title: "Document & Data Processing",
    description:
      "Turn unstructured PDFs, forms, and spreadsheet exports into clean, validated records ready for your CRM or reporting dashboard.",
  },
  {
    title: "Lead Management Automation",
    description:
      "Capture, enrich, deduplicate, and route incoming business enquiries so your team focuses on qualified conversations.",
  },
];

export const customSoftwareModules = [
  {
    title: "CRM & Lead Pipelines",
    description:
      "Track enquiries, proposals, follow-ups, and customer history in one clean interface.",
  },
  {
    title: "ERP-Style Operations & Inventory",
    description:
      "Manage stock levels, purchase orders, vendor records, and multi-department workflows.",
  },
  {
    title: "Booking & Appointment Portals",
    description:
      "Allow clients to request or book time slots with structured intake details.",
  },
  {
    title: "Employee & Internal Management",
    description:
      "Centralize role permissions, task assignments, internal notices, and operational logs.",
  },
];

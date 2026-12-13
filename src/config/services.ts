import type { ServiceItem } from "@/types";

export const servicesData: ServiceItem[] = [
  {
    id: "website-development",
    code: "01",
    title: "WEBSITE DEVELOPMENT",
    shortTitle: "Websites",
    summary:
      "High-performance business websites and web applications built around brand identity, usability and conversion.",
    businessProblem:
      "Outdated, slow, or generic websites fail to earn trust and leave potential customers unsure of what you offer or how to contact you.",
    deliverables: [
      "Corporate websites",
      "Business websites",
      "Landing pages",
      "Portfolio websites",
      "Educational websites",
    ],
    idealFor: [
      "Coaching institutes & schools",
      "Clinics & healthcare practices",
      "Restaurants, retail & local brands",
    ],
    startingPriceInr: 3999,
    estimatedTimeline: "1–3 weeks depending on scope",
  },
  {
    id: "business-dashboards",
    code: "02",
    title: "BUSINESS DASHBOARDS",
    shortTitle: "Dashboards",
    summary:
      "Turn scattered business data into useful, interactive information systems.",
    businessProblem:
      "Critical numbers trapped across multiple Excel files, WhatsApp updates, and paper logs slow down daily decision-making.",
    deliverables: [
      "Business analytics",
      "Sales dashboards",
      "Inventory management",
      "Excel and CSV data portals",
      "Reporting systems",
    ],
    idealFor: [
      "Retail shops & distributors",
      "Multi-branch service businesses",
      "Operations & finance teams",
    ],
    startingPriceInr: 19999,
    estimatedTimeline: "3–5 weeks depending on data complexity",
  },
  {
    id: "custom-software",
    code: "03",
    title: "CUSTOM SOFTWARE",
    shortTitle: "Custom Software",
    summary:
      "Build applications that match the way your business works.",
    businessProblem:
      "Off-the-shelf tools often force your team into awkward workarounds or charge recurring per-seat fees for features you never use.",
    deliverables: [
      "CRM applications",
      "Appointment systems",
      "Enquiry management",
      "Student management",
      "Internal operational tools",
    ],
    idealFor: [
      "Startups & growing teams",
      "Clinics & appointment-driven firms",
      "Educational & training centers",
    ],
    startingPriceInr: 19999,
    estimatedTimeline: "3–6 weeks depending on workflows",
  },
  {
    id: "workflow-automation",
    code: "04",
    title: "WORKFLOW AUTOMATION",
    shortTitle: "Automation",
    summary:
      "Reduce repetitive operations through practical automation and software integrations.",
    businessProblem:
      "Manual copy-pasting between enquiry forms, spreadsheets, and messaging apps wastes hours every week and causes missed follow-ups.",
    deliverables: [
      "Form processing",
      "Spreadsheet workflows",
      "Notifications",
      "Business process automation",
      "AI integrations where appropriate",
    ],
    idealFor: [
      "Sales & admissions teams",
      "Real estate & service agencies",
      "High-volume enquiry businesses",
    ],
    startingPriceInr: 12999,
    estimatedTimeline: "1–3 weeks depending on integrations",
  },
  {
    id: "digital-support",
    code: "05",
    title: "DIGITAL SUPPORT",
    shortTitle: "Support",
    summary:
      "Keep business systems updated, reliable and maintainable.",
    businessProblem:
      "Websites and internal tools degrade over time when content goes stale, dependencies break, or small bugs accumulate without ownership.",
    deliverables: [
      "Website maintenance",
      "Bug fixes",
      "Content updates",
      "Performance checks",
      "Technical support",
    ],
    idealFor: [
      "Businesses with existing sites",
      "Teams without in-house developers",
      "Post-launch SHIVORA clients",
    ],
    startingPriceInr: 3999,
    estimatedTimeline: "Ongoing or per-milestone",
  },
];

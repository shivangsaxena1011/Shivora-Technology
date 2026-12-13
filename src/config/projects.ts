import type { ProjectConcept } from "@/types";

/**
 * Concept demonstration projects showcasing SHIVORA Technologies capabilities.
 * Clearly labeled as concept demonstrations — replace with live client case studies as engagements complete.
 */
export const projectsData: ProjectConcept[] = [
  {
    slug: "eduflow",
    title: "EDUFLOW",
    category: "Websites",
    badge: "CONCEPT DEMONSTRATION",
    tagline: "Coaching institute website and admissions portal.",
    problem:
      "Prospective students and parents often struggle to compare batch schedules, faculty details, and fee structures when institutes rely solely on scattered PDFs and manual phone calls.",
    solution:
      "A clean, mobile-first institute showcase paired with a structured course explorer, batch timing matrix, and instant admission enquiry routing.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    outcomes: [
      "Structured course & batch discovery in under 30 seconds",
      "Pre-qualified admission enquiries with student stream & preferred batch",
      "Clear parent-friendly layout on budget mobile devices",
    ],
    keyFeatures: [
      "Interactive Batch & Stream Filter",
      "Admission Enquiry & Counseling Request Flow",
      "Scholarship / Test Date Announcement Banner",
      "Faculty & Curriculum Breakdown",
    ],
    previewType: "eduflow",
  },
  {
    slug: "stockpilot",
    title: "STOCKPILOT",
    category: "Dashboards",
    badge: "CONCEPT DEMONSTRATION",
    tagline: "Inventory management and analytics dashboard.",
    problem:
      "Retailers and regional distributors frequently track stock levels, reorder points, and supplier bills across disconnected spreadsheets, leading to stockouts or over-ordering.",
    solution:
      "An operational command center featuring real-time stock health indicators, CSV/Excel import readiness, category turnover views, and low-stock reorder alerts.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Data Visualization"],
    outcomes: [
      "Immediate visibility into low-stock and fast-moving SKUs",
      "Structured daily sales vs. purchase comparison",
      "Export-ready reporting without manual spreadsheet formulas",
    ],
    keyFeatures: [
      "SKU Stock Health & Reorder Thresholds",
      "Category-wise Revenue & Margin Breakdown",
      "Excel / CSV Import & Validation Flow",
      "Supplier Purchase Order Tracker",
    ],
    previewType: "stockpilot",
  },
  {
    slug: "tablecraft",
    title: "TABLECRAFT",
    category: "Hospitality",
    badge: "CONCEPT DEMONSTRATION",
    tagline: "Restaurant business website and enquiry experience.",
    problem:
      "Independent restaurants and cafes lose direct brand identity when their only online presence is a third-party delivery listing, making group bookings and catering enquiries difficult.",
    solution:
      "An atmospheric, editorial restaurant website with a filterable signature menu, private dining & catering enquiry flow, and one-tap location/table requests.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Responsive UI"],
    outcomes: [
      "Direct table & private event enquiries without platform commissions",
      "Fast-loading digital menu tailored for mobile QR scans",
      "Cohesive visual storytelling that elevates dining perception",
    ],
    keyFeatures: [
      "Interactive Curated Menu & Dietary Filters",
      "Table & Group Catering Enquiry Builder",
      "Chef Specials & Seasonal Highlight Cards",
      "Direct Map & Hours Integration",
    ],
    previewType: "tablecraft",
  },
];

export function getProjectBySlug(slug: string): ProjectConcept | undefined {
  return projectsData.find((project) => project.slug === slug);
}

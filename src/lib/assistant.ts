import { servicesData } from "@/config/services";
import { faqItems, industriesData, processSteps } from "@/config/site";
import { getRuntimeEnv } from "@/lib/db";
import { sanitizeText } from "@/lib/validation";

export interface AssistantSuggestion {
  label: string;
  href: string;
  variant?: "primary" | "secondary";
}

export interface AssistantReply {
  reply: string;
  suggestions: AssistantSuggestion[];
  followUps: string[];
  mode: "grounded" | "ai-grounded";
}

interface WeightedKeyword {
  term: string;
  weight?: number;
}

interface IntentMatchRule {
  keywords: Array<string | WeightedKeyword>;
  serviceSlug?: string;
  reply: string;
  extraLinks?: AssistantSuggestion[];
  followUps: string[];
}

const DEFAULT_FOLLOW_UPS = [
  "Website for my business",
  "AI workflow automation",
  "Custom CRM or dashboard",
  "How do pricing & timelines work?",
];

function buildStartHref(serviceSlug: string | undefined, query: string): string {
  const params = new URLSearchParams();
  if (serviceSlug) {
    params.set("service", serviceSlug);
  }
  const trimmed = query.trim();
  if (trimmed.length >= 8) {
    params.set("description", trimmed.slice(0, 300));
  }
  const qs = params.toString();
  return qs ? `/start-your-project?${qs}` : "/start-your-project";
}

const INTENT_RULES: IntentMatchRule[] = [
  {
    keywords: [
      "price",
      "pricing",
      "cost",
      "budget",
      "quote",
      "estimate",
      "how much",
      "charge",
      "timeline",
      "long",
      "weeks",
      "days",
      "own",
      "ownership",
      "domain",
      "hosting",
    ],
    reply: `${faqItems[6].answer} ${faqItems[7].answer}`,
    extraLinks: [
      { label: "See Our 5-Step Process", href: "/process", variant: "secondary" },
      { label: "Browse All FAQs", href: "/faq", variant: "secondary" },
    ],
    followUps: [
      "What services do you offer?",
      "Website for my coaching institute",
      "AI workflow automation",
    ],
  },
  {
    keywords: [
      { term: "ai", weight: 2 },
      { term: "automation", weight: 2 },
      { term: "automate", weight: 2 },
      { term: "chatbot", weight: 3 },
      "customer support",
      "assistant",
      "bot",
      "workflow",
      "triage",
      "document",
      "lead routing",
      "repetitive",
    ],
    serviceSlug: "ai-workflow-automation",
    reply:
      "Through AI & Workflow Automation, we build customer support assistants, automated lead qualification and routing, document/data parsing, and repetitive workflow automations integrated with your existing channels.",
    followUps: [
      "Custom CRM or dashboard",
      "How do pricing & timelines work?",
      "What is your 5-step process?",
    ],
  },
  {
    keywords: [
      "dashboard",
      "analytics",
      "excel",
      "csv",
      "report",
      "reporting",
      "chart",
      "kpi",
      "metrics",
      "spreadsheet",
    ],
    serviceSlug: "business-dashboards-analytics",
    reply:
      "Our Business Dashboards & Analytics service turns scattered Excel/CSV files and database logs into clean sales dashboards, operational reporting portals, and interactive KPI visualizations.",
    followUps: [
      "Custom CRM or management tool",
      "API & payment integrations",
      "How do pricing & timelines work?",
    ],
  },
  {
    keywords: [
      "crm",
      "erp",
      "inventory",
      "booking",
      "appointment",
      "software",
      "employee",
      "management",
      "portal",
      "internal tool",
      "clinic",
    ],
    serviceSlug: "custom-software-development",
    reply:
      "We engineer Custom Software matched to your exact workflow—including CRM pipelines, inventory management, booking and appointment portals, employee tools, and ERP-style internal business applications.",
    followUps: [
      "AI lead & support automation",
      "Business dashboards & CSV portals",
      "How do pricing & timelines work?",
    ],
  },
  {
    keywords: [
      "api",
      "integration",
      "integrate",
      "payment",
      "gateway",
      "razorpay",
      "stripe",
      "webhook",
      "database",
      "sync",
      "connect",
    ],
    serviceSlug: "api-system-integration",
    reply:
      "Our API & System Integration service connects third-party APIs, online payment gateways, messaging alerts, and operational databases so customer records stay synchronized without manual double-entry.",
    followUps: [
      "Custom software development",
      "AI workflow automation",
      "How do pricing & timelines work?",
    ],
  },
  {
    keywords: [
      "support",
      "maintenance",
      "maintain",
      "upgrade",
      "existing website",
      "bug",
      "slow",
      "performance",
      "speed",
      "consult",
      "consulting",
      "audit",
    ],
    serviceSlug: "technical-support-consulting",
    reply:
      "Through Technical Support & Digital Consulting, we help audit architectures, optimize speed and Core Web Vitals, fix issues, modernize existing websites or software, and provide ongoing maintenance.",
    followUps: [
      "Website development",
      "How do pricing & timelines work?",
      "What is your 5-step process?",
    ],
  },
  {
    keywords: [
      { term: "website", weight: 3 },
      { term: "web", weight: 2 },
      { term: "landing", weight: 2 },
      { term: "ecommerce", weight: 2 },
      { term: "e-commerce", weight: 2 },
      "site",
      "shop",
      "store",
      "retail",
      "coaching",
      "institute",
      "school",
      "college",
      "education",
      "portfolio",
    ],
    serviceSlug: "website-development",
    reply:
      "We build high-clarity websites and web platforms—including business sites, landing pages, coaching institute & educational portals, and e-commerce storefronts—designed for mobile speed, SEO, and lead conversion.",
    followUps: [
      "AI lead & support automation",
      "Custom CRM or booking portal",
      "How do pricing & timelines work?",
    ],
  },
  {
    keywords: [
      { term: "process", weight: 2 },
      { term: "step by step", weight: 3 },
      { term: "how do you work", weight: 3 },
      "step",
      "steps",
      "how you work",
      "deliver",
      "delivery",
      "after submit",
      "what happens",
    ],
    reply: `Every project follows 5 structured stages: ${processSteps
      .map((s) => `${s.step} (${s.title})`)
      .join(" -> ")}. Once you submit an inquiry, you receive a tracking reference ID immediately.`,
    extraLinks: [
      { label: "View Detailed Process", href: "/process", variant: "secondary" },
    ],
    followUps: [
      "How do pricing & timelines work?",
      "Website for my business",
      "AI workflow automation",
    ],
  },
  {
    keywords: [
      "industry",
      "industries",
      "business type",
      "startup",
      "smb",
      "local",
      "who do you work",
      "sectors",
    ],
    reply: `We partner with ${industriesData
      .slice(0, 6)
      .map((i) => i.title.toLowerCase())
      .join(", ")}, retail businesses, and growing organizations looking for reliable websites, automation, or custom software.`,
    extraLinks: [
      { label: "Industries We Serve", href: "/industries", variant: "secondary" },
      { label: "Browse Solutions", href: "/solutions", variant: "secondary" },
    ],
    followUps: [
      "Website for my business",
      "Custom CRM or dashboard",
      "How do pricing & timelines work?",
    ],
  },
];

function matchesWordTerm(text: string, term: string): boolean {
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`\\b${escaped}\\b`, "i").test(text);
}

function findBestRule(message: string): IntentMatchRule | null {
  let bestRule: IntentMatchRule | null = null;
  let bestScore = 0;

  for (const rule of INTENT_RULES) {
    let score = 0;
    for (const entry of rule.keywords) {
      const term = typeof entry === "string" ? entry : entry.term;
      const weight =
        typeof entry === "string" ? (term.includes(" ") ? 2 : 1) : entry.weight ?? 1;
      if (matchesWordTerm(message, term)) {
        score += weight;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestRule = rule;
    }
  }

  return bestRule;
}

function buildSuggestions(
  rule: IntentMatchRule | null,
  rawQuery: string
): AssistantSuggestion[] {
  if (!rule) {
    return [
      {
        label: "Start Your Project",
        href: buildStartHref(undefined, rawQuery),
        variant: "primary",
      },
      { label: "Explore All 6 Services", href: "/services", variant: "secondary" },
      { label: "Browse Solutions", href: "/solutions", variant: "secondary" },
    ];
  }

  const matchedService = rule.serviceSlug
    ? servicesData.find((s) => s.slug === rule.serviceSlug)
    : undefined;

  const suggestions: AssistantSuggestion[] = [
    {
      label: matchedService
        ? `Start ${matchedService.shortTitle} Project`
        : "Start Your Project",
      href: buildStartHref(rule.serviceSlug, rawQuery),
      variant: "primary",
    },
  ];

  if (matchedService) {
    suggestions.push({
      label: `${matchedService.shortTitle} Scope`,
      href: `/services/${matchedService.slug}`,
      variant: "secondary",
    });
  }

  if (rule.extraLinks) {
    suggestions.push(...rule.extraLinks);
  }

  return suggestions.slice(0, 3);
}

function buildGroundedPromptContext(): string {
  const servicesSummary = servicesData
    .map((s) => `- ${s.title}: ${s.summary} (Deliverables: ${s.deliverables.join(", ")})`)
    .join("\n");
  const processSummary = processSteps
    .map((p) => `- ${p.step} ${p.title}: ${p.summary}`)
    .join("\n");
  const faqSummary = faqItems
    .map((f) => `Q: ${f.question}\nA: ${f.answer}`)
    .join("\n");

  return [
    "You are SHIVORA Assistant, the automated business solutions guide for SHIVORA Technologies.",
    "Positioning: We Build Digital Solutions That Move Your Business Forward.",
    "STRICT RULES:",
    "1. Answer ONLY using the verified catalog below. Never invent pricing numbers, client counts, case studies, office addresses, phone numbers, or email addresses.",
    "2. Never mention any parent organization, sister company, or student programs.",
    "3. Keep answers concise, clear, and B2B-focused (under 85 words). End by guiding them to share requirements via the Start Your Project form when helpful.",
    "",
    "SERVICES:",
    servicesSummary,
    "",
    "PROCESS:",
    processSummary,
    "",
    "FAQS:",
    faqSummary,
  ].join("\n");
}

async function tryGeminiGroundedReply(
  userMessage: string
): Promise<string | null> {
  const env = (await getRuntimeEnv()) as CloudflareEnv & {
    GEMINI_API_KEY?: string;
  };
  const apiKey = (env.GEMINI_API_KEY || process.env.GEMINI_API_KEY || "").trim();
  if (!apiKey) return null;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: buildGroundedPromptContext() }],
          },
          contents: [
            {
              role: "user",
              parts: [{ text: userMessage }],
            },
          ],
          generationConfig: {
            temperature: 0.3,
            maxOutputTokens: 220,
          },
        }),
        signal: AbortSignal.timeout(4000),
      }
    );

    if (!response.ok) return null;

    const data = (await response.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (!text) return null;

    // Extra guardrail against disallowed terms or fabricated markdown clutter
    const lower = text.toLowerCase();
    if (lower.includes("youth forge") || lower.includes("campuslaunch")) {
      return null;
    }

    return text;
  } catch {
    return null;
  }
}

export async function resolveAssistantReply(
  rawMessage: string
): Promise<AssistantReply> {
  const cleanMessage = sanitizeText(rawMessage, 400);
  const matchedRule = findBestRule(cleanMessage);
  const suggestions = buildSuggestions(matchedRule, cleanMessage);
  const followUps = matchedRule ? matchedRule.followUps : DEFAULT_FOLLOW_UPS;

  const aiReply = await tryGeminiGroundedReply(cleanMessage);
  if (aiReply) {
    return {
      reply: aiReply,
      suggestions,
      followUps,
      mode: "ai-grounded",
    };
  }

  if (matchedRule) {
    return {
      reply: matchedRule.reply,
      suggestions,
      followUps,
      mode: "grounded",
    };
  }

  return {
    reply:
      "SHIVORA Technologies builds business websites, AI workflow automations, custom software (CRMs, booking portals, inventory systems), business dashboards, API integrations, and ongoing support. Tell me what you are looking to build, or jump directly to your project brief.",
    suggestions,
    followUps,
    mode: "grounded",
  };
}

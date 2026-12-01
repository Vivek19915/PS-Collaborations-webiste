import type { LucideIcon } from "lucide-react";
import {
  AppWindow,
  Network,
  BarChart3,
  Users,
  Cloud,
  Workflow,
  Database,
  ShieldCheck,
  Rocket,
  Gauge,
  Headset,
  Code2,
} from "lucide-react";

export const SITE = {
  name: "PS Collaborations",
  shortName: "PS Collaborations",
  url: "https://pscollaborations.com",
  description:
    "PS Collaborations is a Hyderabad-based enterprise IT consulting firm delivering application engineering, system integration, data & analytics, and dedicated technology staffing for growing businesses.",
  email: "info@pscollaborations.com",
  phone: "+91 98851 90479",
  phoneHref: "+919885190479",
  address: {
    line1: "Alt.F Green Towers, 116 & 118, 1st Floor",
    line2: "Opp. Hyderabad Public School, Mayur Marg, Begumpet",
    street: "Alt.F Green Towers, 116 & 118, 1st Floor, Mayur Marg, Begumpet",
    city: "Hyderabad",
    state: "Telangana",
    zip: "500016",
    country: "India",
  },
  hours: "Mon – Sat, 9:30 AM – 6:30 PM IST",
} as const;

export const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Careers", href: "/careers" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export type ServicePillar = {
  slug: string;
  icon: LucideIcon;
  name: string;
  shortDescription: string;
  description: string;
  capabilities: string[];
  deliverables: string[];
  outcomes: string[];
};

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    slug: "application-services",
    icon: AppWindow,
    name: "Application Services",
    shortDescription:
      "Custom web and mobile engineering, legacy modernization, and cloud-native application builds.",
    description:
      "We design, build, and modernize the applications your business runs on — from customer-facing web and mobile products to the internal systems your teams depend on every day. Our engineering pods work in your stack, your sprint cadence, and your codebase.",
    capabilities: [
      "Custom web & mobile application development",
      "Legacy system modernization & re-platforming",
      "Cloud-native architecture (AWS, Azure, GCP)",
      "API-first product engineering",
      "QA automation & performance hardening",
    ],
    deliverables: [
      "Production-ready web and mobile applications",
      "Modernization roadmaps with phased migration plans",
      "CI/CD pipelines and automated test suites",
      "Technical documentation and architecture diagrams",
    ],
    outcomes: [
      "Faster feature delivery without compromising stability",
      "Reduced technical debt and infrastructure cost",
      "Applications that scale with transaction volume",
    ],
  },
  {
    slug: "enterprise-integration",
    icon: Network,
    name: "Enterprise Integration",
    shortDescription:
      "API orchestration, middleware, ERP/CRM connectivity, and workflow automation across your systems.",
    description:
      "Enterprises run on a patchwork of ERP, CRM, HRMS, and point solutions that need to speak to each other reliably. We design integration layers and automate the workflows between them, so data moves accurately and your teams stop reconciling spreadsheets.",
    capabilities: [
      "API design, orchestration & gateway management",
      "Middleware implementation (ESB, iPaaS)",
      "ERP & CRM connectivity (SAP, Salesforce, and others)",
      "Business process & workflow automation",
      "Event-driven architecture & message queuing",
    ],
    deliverables: [
      "Documented integration architecture & data-flow maps",
      "Reusable API layers and connector libraries",
      "Automated workflows replacing manual handoffs",
      "Monitoring and alerting for integration health",
    ],
    outcomes: [
      "Single source of truth across business systems",
      "Fewer manual errors in cross-system data entry",
      "Faster rollout of new tools into the existing stack",
    ],
  },
  {
    slug: "data-analytics",
    icon: BarChart3,
    name: "Data & Analytics",
    shortDescription:
      "BI dashboards, data pipelines, predictive insights, and cloud data warehousing.",
    description:
      "We turn scattered operational data into decisions. That means building the pipelines that move data reliably, the warehouses that store it efficiently, and the dashboards that put the right numbers in front of the right people — on time, every time.",
    capabilities: [
      "Data pipeline & ETL/ELT engineering",
      "Cloud data warehousing (Snowflake, BigQuery, Redshift)",
      "BI dashboarding (Power BI, Tableau, Looker)",
      "Predictive & prescriptive analytics models",
      "Data governance & quality frameworks",
    ],
    deliverables: [
      "End-to-end data pipelines from source to dashboard",
      "Centralized data warehouse with defined data models",
      "Self-service BI dashboards for business stakeholders",
      "Documented data governance and access policies",
    ],
    outcomes: [
      "Decisions backed by live data instead of static reports",
      "Hours saved per week on manual data reconciliation",
      "Early visibility into trends, risk, and opportunity",
    ],
  },
  {
    slug: "digital-solutions-staffing",
    icon: Users,
    name: "Digital Solutions & Staffing",
    shortDescription:
      "Dedicated engineering pods, IT consulting, and managed operations support.",
    description:
      "When the constraint is capacity rather than architecture, we embed dedicated engineering and operations talent directly into your delivery model — vetted, onboarded fast, and managed for SLA-driven output, without the overhead of direct hiring.",
    capabilities: [
      "Dedicated engineering pods & staff augmentation",
      "IT advisory & technology consulting",
      "Managed operations & voice/non-voice support teams",
      "Rapid team scaling for project surges",
      "Vendor & delivery governance",
    ],
    deliverables: [
      "Staffed, onboarded teams ready within agreed timelines",
      "SLA-backed delivery and reporting cadence",
      "Dedicated account and delivery management",
      "Flexible scale-up / scale-down engagement terms",
    ],
    outcomes: [
      "Predictable delivery capacity without hiring overhead",
      "Faster ramp-up on new initiatives and peak workloads",
      "Access to specialized skills on demand",
    ],
  },
];

export const WHY_US = [
  {
    icon: Rocket,
    title: "Rapid Team Scaling",
    description:
      "Stand up a fully onboarded engineering or operations pod in weeks, not quarters — sized to the initiative, not a fixed headcount contract.",
  },
  {
    icon: ShieldCheck,
    title: "SLA-Driven Delivery",
    description:
      "Every engagement runs against agreed service levels and reporting cadences, so delivery status is never a guessing game.",
  },
  {
    icon: Gauge,
    title: "Domain-Tested Expertise",
    description:
      "Engineers and consultants who have shipped in regulated, high-volume, and integration-heavy environments — not generalists learning on your dime.",
  },
  {
    icon: Workflow,
    title: "End-to-End Lifecycle Support",
    description:
      "From discovery through build, integration, and managed support — one accountable partner instead of a relay of vendors.",
  },
];

export const TRUST_METRICS = [
  { label: "Enterprise Delivery", icon: ShieldCheck },
  { label: "Hyderabad Tech Hub", icon: Code2 },
  { label: "End-to-End Lifecycle Support", icon: Workflow },
  { label: "Cloud-Native Engineering", icon: Cloud },
];

export type EngagementModel = {
  value: string;
  label: string;
  tagline: string;
  description: string;
  bestFor: string[];
  icon: LucideIcon;
};

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    value: "dedicated-teams",
    label: "Dedicated Teams",
    tagline: "Your extended engineering bench",
    description:
      "A dedicated pod of engineers, analysts, or operations specialists working exclusively on your roadmap under your direction, with PS Collaborations managing sourcing, onboarding, and performance.",
    bestFor: [
      "Ongoing product development",
      "Multi-quarter modernization programs",
      "Teams needing to scale up or down with demand",
    ],
    icon: Users,
  },
  {
    value: "fixed-scope",
    label: "Fixed-Scope Delivery",
    tagline: "Defined outcomes, defined cost",
    description:
      "A scoped project with clear deliverables, timeline, and pricing agreed upfront — suited to well-defined initiatives like a platform migration, integration build, or analytics rollout.",
    bestFor: [
      "Legacy modernization projects",
      "ERP/CRM integration builds",
      "Time-boxed analytics or automation initiatives",
    ],
    icon: Workflow,
  },
  {
    value: "strategic-consulting",
    label: "Strategic Consulting",
    tagline: "Advisory before you build",
    description:
      "Technology and operations advisory to assess current-state systems, define architecture, and build a roadmap before committing engineering resources.",
    bestFor: [
      "Technology due diligence & audits",
      "Architecture & platform strategy",
      "Build-vs-buy and vendor evaluation",
    ],
    icon: Gauge,
  },
];

export type CareerRole = {
  id: string;
  title: string;
  category: "Engineering" | "Operations" | "Voice/Support";
  location: string;
  type: string;
  experience: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
};

export const CAREER_ROLES: CareerRole[] = [
  {
    id: "fullstack-developer",
    title: "Full-Stack Software Developer",
    category: "Engineering",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "2–5 years",
    description:
      "Build and ship features across the stack for client application engagements, working directly with architects and product stakeholders.",
    responsibilities: [
      "Develop and maintain web applications using React/Next.js and Node.js",
      "Write clean, tested, maintainable code reviewed by senior engineers",
      "Collaborate with QA and DevOps on CI/CD and release cycles",
      "Participate in sprint planning and client-facing technical discussions",
    ],
    requirements: [
      "Strong grasp of JavaScript/TypeScript, React, and REST/GraphQL APIs",
      "Experience with relational or NoSQL databases",
      "Familiarity with Git-based workflows and cloud deployment",
      "Comfortable working directly with client engineering teams",
    ],
  },
  {
    id: "integration-engineer",
    title: "Enterprise Integration Engineer",
    category: "Engineering",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "3–6 years",
    description:
      "Design and implement integration layers connecting ERP, CRM, and custom systems for enterprise clients.",
    responsibilities: [
      "Build and maintain API integrations between enterprise systems",
      "Implement middleware and event-driven workflows",
      "Troubleshoot data-flow issues across connected systems",
      "Document integration architecture for client handover",
    ],
    requirements: [
      "Experience with API design, middleware, or iPaaS tools",
      "Exposure to ERP/CRM platforms (SAP, Salesforce, or similar)",
      "Working knowledge of message queues and event-driven patterns",
      "Strong debugging and systems-thinking skills",
    ],
  },
  {
    id: "data-analyst",
    title: "Data Analyst / BI Developer",
    category: "Engineering",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "2–4 years",
    description:
      "Build data pipelines and BI dashboards that give client stakeholders self-service visibility into their operations.",
    responsibilities: [
      "Develop ETL/ELT pipelines from client source systems",
      "Build and maintain dashboards in Power BI or Tableau",
      "Partner with client stakeholders to define reporting requirements",
      "Maintain data quality and documentation standards",
    ],
    requirements: [
      "Proficiency in SQL and at least one BI tool",
      "Understanding of data warehousing concepts",
      "Experience with Python or similar for data transformation a plus",
      "Clear communicator comfortable presenting to stakeholders",
    ],
  },
  {
    id: "delivery-manager",
    title: "IT Delivery & Operations Manager",
    category: "Operations",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "5–8 years",
    description:
      "Own delivery governance across multiple client engagements, ensuring SLA adherence and clean escalation handling.",
    responsibilities: [
      "Manage delivery schedules and SLA reporting across engagements",
      "Act as the primary escalation point for client delivery concerns",
      "Coordinate resourcing between engineering, data, and support pods",
      "Run weekly and monthly delivery reviews with leadership",
    ],
    requirements: [
      "Experience managing IT services or staffing delivery operations",
      "Strong stakeholder management and reporting discipline",
      "Comfort working across multiple concurrent engagements",
      "PMP, Agile, or equivalent delivery certification preferred",
    ],
  },
  {
    id: "talent-operations",
    title: "Talent Operations Specialist",
    category: "Operations",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "1–3 years",
    description:
      "Support rapid sourcing, screening, and onboarding for client staffing and dedicated-pod engagements.",
    responsibilities: [
      "Source and screen candidates for engineering and support roles",
      "Coordinate interview scheduling with client hiring managers",
      "Manage onboarding documentation and compliance checklists",
      "Track staffing pipeline metrics and time-to-fill",
    ],
    requirements: [
      "Prior experience in IT recruitment or staffing operations",
      "Strong organizational and communication skills",
      "Comfort working against hiring deadlines and SLAs",
    ],
  },
  {
    id: "voice-process-specialist",
    title: "Operations & Voice Process Specialist",
    category: "Voice/Support",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "0–2 years",
    description:
      "Handle inbound and outbound voice support for client operations programs, meeting quality and turnaround benchmarks.",
    responsibilities: [
      "Manage inbound/outbound calls per client process guidelines",
      "Log interactions accurately in the client's CRM/ticketing tool",
      "Meet quality, AHT, and resolution benchmarks",
      "Escalate complex cases to the appropriate specialist team",
    ],
    requirements: [
      "Excellent spoken and written English communication",
      "Prior voice process or customer support experience preferred",
      "Comfortable working in rotational shifts where required",
    ],
  },
  {
    id: "chat-support-specialist",
    title: "International Chat Support Specialist (Non-Voice)",
    category: "Voice/Support",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "0–2 years",
    description:
      "Deliver non-voice chat support for international client accounts, resolving queries within defined SLAs.",
    responsibilities: [
      "Respond to customer chat queries across multiple concurrent threads",
      "Resolve or escalate issues per documented playbooks",
      "Maintain accurate records of resolutions and recurring issues",
      "Flag process gaps back to the client success team",
    ],
    requirements: [
      "Strong written English and fast, accurate typing",
      "Comfortable multitasking across concurrent chat sessions",
      "Prior international process experience is a plus",
    ],
  },
];

export const CAREER_CATEGORIES = [
  "All",
  "Engineering",
  "Operations",
  "Voice/Support",
] as const;

export const METHODOLOGY = [
  {
    step: "01",
    title: "Discover",
    description:
      "We assess current-state systems, constraints, and business goals to define scope, risks, and success criteria before any build begins.",
    icon: Gauge,
  },
  {
    step: "02",
    title: "Architect",
    description:
      "We design the technical approach — application architecture, integration points, and data model — and validate it with your stakeholders.",
    icon: Network,
  },
  {
    step: "03",
    title: "Build",
    description:
      "Engineering pods execute in agreed sprints with continuous QA, integration testing, and regular delivery checkpoints.",
    icon: Code2,
  },
  {
    step: "04",
    title: "Scale",
    description:
      "We hand over, monitor, and extend the solution — scaling the team or system as usage and requirements grow.",
    icon: Rocket,
  },
];

export const CORE_VALUES = [
  {
    icon: ShieldCheck,
    title: "Accountability",
    description: "We commit to SLAs and own outcomes, not just hours billed.",
  },
  {
    icon: Database,
    title: "Engineering Rigor",
    description: "Tested, documented, maintainable work — built to outlast the engagement.",
  },
  {
    icon: Headset,
    title: "Responsiveness",
    description: "Clear communication and fast turnaround on escalations and change requests.",
  },
  {
    icon: Users,
    title: "Partnership",
    description: "We operate as an extension of your team, not an external vendor at arm's length.",
  },
];

export const SERVICE_INTEREST_OPTIONS = [
  { value: "application-services", label: "Application Services" },
  { value: "enterprise-integration", label: "Enterprise Integration" },
  { value: "data-analytics", label: "Data & Analytics" },
  { value: "digital-solutions-staffing", label: "Digital Solutions & Staffing" },
  { value: "general-inquiry", label: "General Inquiry" },
] as const;

import type { ComponentType, SVGProps } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Network,
  BarChart3,
  Users,
  Cloud,
  Workflow,
  ShieldCheck,
  Rocket,
  Gauge,
  Headset,
  Code2,
  BrainCircuit,
  Palette,
  TrendingUp,
  FileText,
  Briefcase,
  Handshake,
  Compass,
  ClipboardCheck,
} from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  XIcon,
  LinkedinIcon,
  YoutubeIcon,
  WhatsappIcon,
} from "@/components/social-icons";

export const SITE = {
  name: "PS Collaborations",
  shortName: "PS Collaborations",
  url: "https://pscollaborations.com",
  description:
    "PS Collaborations is a Hyderabad-based technology and business services firm delivering AI & ML, full-stack engineering, data, cybersecurity, network administration, and dedicated support services for growing businesses.",
  email: "info@pscollaborations.com",
  phone: "+91 98851 90479",
  phoneHref: "+919885190479",
  address: {
    line1: "Alt.F Green Towers",
    line2: "Opp. Hyderabad Public School, Mayur Marg, Begumpet",
    street: "Alt.F Green Towers, Mayur Marg, Begumpet",
    city: "Hyderabad",
    state: "Telangana",
    zip: "500016",
    country: "India",
  },
  hours: "Mon – Sat, 9:30 AM – 6:30 PM IST",
  /** The same hours, for structured data (24-hour clock, IST). Keep in step with `hours`. */
  openingHours: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:30",
    closes: "18:30",
  },
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Blogs", href: "/blog" },
  { label: "Services", href: "/services" },
  { label: "Careers", href: "/careers" },
] as const;

export type SocialLink = {
  label: string;
  href: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/pscollaborations/",
    icon: FacebookIcon,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/pscollaborations/",
    icon: InstagramIcon,
  },
  {
    label: "X (Twitter)",
    href: "https://x.com/PSCollabor84836",
    icon: XIcon,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/ps-collaborations/",
    icon: LinkedinIcon,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@pscollaborations",
    icon: YoutubeIcon,
  },
  {
    label: "WhatsApp Channel",
    href: "https://whatsapp.com/channel/0029VaWw7D4GE56tRtiHdE0t",
    icon: WhatsappIcon,
  },
];

export type ServiceSection = {
  heading: string;
  body: string;
};

export type ServicePillar = {
  slug: string;
  icon: LucideIcon;
  name: string;
  shortDescription: string;
  description: string;
  sections?: ServiceSection[];
  closing?: string;
  capabilities: string[];
  deliverables: string[];
  outcomes: string[];
};

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    slug: "hr-consulting-services",
    icon: Briefcase,
    name: "HR Consulting Services",
    shortDescription:
      "End-to-end HR outsourcing — recruitment, payroll, and compliance — so you can focus on your strategic goals.",
    description:
      "Partner with PS Collaborations for efficient HR consulting services. As your HR outsourcing partner, you get access to knowledgeable HR specialists, affordable solutions, and cutting-edge technology, backed by a genuine commitment to your company's success.\n\nJoin forces with one of the leading HR outsourcing providers in Hyderabad and let us handle your HR requirements — recruitment, payroll, compliance, and employee relations — so you can concentrate on your strategic objectives.",
    sections: [
      {
        heading: "What We Handle For You",
        body: "From sourcing and screening candidates to processing payroll, staying on top of statutory compliance, and managing employee relations, our HR specialists become an extension of your team. We bring the processes, documentation, and expertise of an in-house HR department, without the overhead of building one from scratch.",
      },
    ],
    closing:
      "Choose PS Collaborations for a partner committed to taking HR off your plate — so your leadership team can spend its time on strategy and growth, not paperwork and compliance risk.",
    capabilities: [
      "End-to-end recruitment and staffing support",
      "Payroll processing and statutory compliance management",
      "Employee onboarding and HR documentation",
      "Performance management and HR policy design",
      "Employee relations and grievance handling",
    ],
    deliverables: [
      "A fully managed HR function tailored to your business",
      "Documented HR policies and compliance records",
      "Payroll processed accurately and on schedule",
      "A dedicated HR point of contact",
    ],
    outcomes: [
      "Lower HR overhead without sacrificing quality",
      "Reduced compliance risk",
      "More leadership time spent on strategic priorities instead of HR administration",
    ],
  },
  {
    slug: "sales-support-services",
    icon: TrendingUp,
    name: "Sales Support Services",
    shortDescription:
      "Lead generation, research, and multi-channel outreach that keep your sales pipeline full.",
    description:
      "At PS Collaborations, we understand that every business is unique. That's why we tailor our lead generation strategies to meet your specific goals and industry needs — helping you fill and qualify a sales pipeline that's actually worth your team's time.",
    sections: [
      {
        heading: "Comprehensive Research",
        body: "We conduct in-depth research into your target audience, industry trends, and competitive landscape, so the leads we generate are not only relevant but have real potential to convert.",
      },
      {
        heading: "Data-Driven Strategies",
        body: "We use advanced analytics and tools to identify and prioritize the leads most likely to convert — maximizing your ROI and minimizing wasted effort and resources.",
      },
      {
        heading: "Multi-Channel Outreach",
        body: "Our outreach spans email marketing, social media, content marketing, and more, so your business gains visibility and generates leads across every platform that matters.",
      },
    ],
    closing:
      "Partner with us to build a sales pipeline that's full of the right leads, not just more leads — so your sales team can spend its time closing, not chasing.",
    capabilities: [
      "Target audience, industry, and competitor research",
      "Data-driven lead scoring and prioritization",
      "Multi-channel outreach (email, social, content marketing)",
      "Sales pipeline and CRM management support",
      "Campaign performance tracking and reporting",
    ],
    deliverables: [
      "A qualified, prioritized lead pipeline",
      "Documented outreach campaigns and messaging",
      "Regular pipeline and conversion reporting",
      "CRM hygiene and process documentation",
    ],
    outcomes: [
      "Higher-quality leads reaching your sales team",
      "Improved ROI on outreach and lead-generation spend",
      "Less time wasted chasing unqualified prospects",
    ],
  },
  {
    slug: "content-services",
    icon: FileText,
    name: "Content Services",
    shortDescription:
      "Website, marketing, and technical content that's researched, written, and ready to publish.",
    description:
      "We plan, write, and edit the content your business needs to inform and convert — website copy, blog and marketing content, technical documentation, and more — researched and tailored to your audience and brand voice.",
    sections: [
      {
        heading: "Content That Does a Job",
        body: "Good content isn't just well-written — it's built to do something: rank in search, explain a complex product simply, or move a reader toward a decision. Before we write a word, we research your audience, your competitors, and your brand voice, so every piece fits naturally into your broader marketing and SEO strategy.",
      },
    ],
    closing:
      "Whether you need a single landing page or an ongoing content calendar, we handle the research, writing, and editing end-to-end — so your team gets publish-ready content without having to chase writers, briefs, and revisions.",
    capabilities: [
      "Website and landing page copywriting",
      "Blog, article, and long-form marketing content",
      "Technical and product documentation",
      "SEO-aware content planning and optimization",
      "Editing, proofreading, and brand-voice consistency checks",
    ],
    deliverables: [
      "Publish-ready copy and content drafts",
      "Content calendars and briefs",
      "SEO recommendations for target content",
      "Style guide alignment across all content",
    ],
    outcomes: [
      "Consistent, on-brand messaging across channels",
      "Content that supports SEO and organic growth",
      "Less internal time spent writing and editing",
    ],
  },
  {
    slug: "ai-ml-services",
    icon: BrainCircuit,
    name: "AI & ML Services",
    shortDescription:
      "Custom machine learning, NLP, and automation solutions that turn your data into a competitive advantage.",
    description:
      "In today's fast-evolving technology landscape, harnessing the power of Artificial Intelligence (AI) and Machine Learning (ML) is no longer optional — it's a necessity for businesses that want to stay competitive. These technologies open up new opportunities for organizations to automate complex processes, extract meaningful insights from data, and enable smarter decision-making.\n\nAt PS Collaborations, we specialize in delivering cutting-edge AI and ML solutions tailored to the unique needs of businesses across industries. Our expertise lies in helping companies unlock the full potential of their data, streamline operations, and implement intelligent systems that drive growth.",
    sections: [
      {
        heading: "Why AI & ML Are Game Changers",
        body: "AI and ML are transforming how businesses operate — letting companies analyze large volumes of data, predict outcomes, and make better-informed decisions, whether that means automating routine tasks, optimizing customer experiences, or building predictive models. Our solutions give you a competitive edge: AI-driven automation reduces manual work while improving accuracy and speed; data analytics and machine learning surface patterns and correlations that drive data-backed decisions; and personalized, AI-powered experiences increase customer engagement and satisfaction.",
      },
    ],
    closing:
      "We believe every business can benefit from AI and machine learning when it's implemented strategically. Whether you're adopting these technologies for the first time or upgrading existing systems, our team guides you through every step — turning your data into meaningful insight and automating the processes that move your business forward.",
    capabilities: [
      "Machine learning models for forecasting, risk scoring, and trend analysis",
      "Natural language processing for sentiment analysis and language understanding",
      "AI-powered robotic process automation (RPA) for repetitive workflows",
      "Computer vision for defect detection, quality inspection, and recognition",
      "Conversational AI chatbots and virtual agents",
    ],
    deliverables: [
      "Trained and validated ML models deployed to production",
      "Automation workflows replacing manual, repetitive tasks",
      "Documented model performance and monitoring dashboards",
      "Integration with existing data and application systems",
    ],
    outcomes: [
      "Less manual work, higher accuracy, and faster workflows",
      "Pattern and insight discovery that drives data-backed decisions",
      "Personalized customer experiences that improve engagement",
    ],
  },
  {
    slug: "data-services",
    icon: BarChart3,
    name: "Data Services",
    shortDescription:
      "Data visualization, data science, and data engineering that turn raw data into actionable strategy.",
    description:
      "In today's rapidly evolving digital landscape, data is one of the most valuable assets a business can own. But simply collecting vast amounts of information isn't enough — it's about transforming that data into meaningful insights that fuel decision-making and growth. At PS Collaborations, we help businesses harness the power of their information, turning raw figures into clear, actionable strategies that drive long-term success.\n\nOur team of data experts understands that every business is unique, with its own challenges and goals. That's why we offer a comprehensive range of services tailored to our clients' needs — whether you're looking to better visualize your information, extract deeper insights through data science, or build a more robust data infrastructure.",
    sections: [
      {
        heading: "Data Visualization",
        body: "Data Visualization brings your information to life. With tools like Power BI and Tableau, we turn complex datasets into visual insights everyone in your organization can understand, from executives to project teams. Power BI gives you a unified strategy for managing information across the business, while Tableau's user-friendly interface lets your team access insights from desktop, mobile, or the cloud, so they can stay on top of crucial trends wherever they are.",
      },
      {
        heading: "Data Science",
        body: "Data Science turns raw data into strategic insight. We gather information from a variety of sources, clean and prepare it for high-quality analysis, and dig into it to uncover the patterns, trends, and correlations that inform business strategy — building models to test hypotheses quickly and guiding you in designing data strategies that align with your business goals.",
      },
      {
        heading: "Data Engineering",
        body: "Data Engineering builds the foundation for seamless data flow. We design scalable, secure storage ready for real-time analytics, make sure data moves seamlessly across your organization so you can act on insights the moment they appear, and apply machine learning techniques to improve operational efficiency and predictive capability.",
      },
    ],
    closing:
      "At PS Collaborations, we don't just handle data — we tell its story. Our tailored solutions in visualization, data science, and engineering help you unlock the full potential of your information, turning raw data into the insight behind smarter decisions, faster growth, and long-term success.",
    capabilities: [
      "Real-time BI dashboards and reporting (Power BI, Tableau)",
      "Data collection, cleansing, and preparation from multiple sources",
      "Pattern analysis, correlation studies, and predictive modeling",
      "Scalable, secure data storage and cloud-based integration",
      "Data strategy and governance guidance",
    ],
    deliverables: [
      "Centralized data pipelines from source to dashboard",
      "Self-service BI dashboards for business stakeholders",
      "Documented data models and governance policies",
      "Predictive models supporting forward-looking decisions",
    ],
    outcomes: [
      "Smarter, faster, evidence-based decision-making",
      "Reduced time spent reconciling data manually",
      "A foundation for long-term, data-driven growth",
    ],
  },
  {
    slug: "ui-ux-services",
    icon: Palette,
    name: "UI/UX Services",
    shortDescription:
      "User research, wireframing, and interface design that turn your product into an intuitive experience.",
    description:
      "In today's fast-paced digital world, a groundbreaking idea isn't enough to guarantee success on its own. A brilliantly functional app that users find confusing to navigate gets abandoned before they ever discover its true potential — that's where UI and UX design come in.\n\nAt PS Collaborations, we know that behind every great app is a seamless user experience (UX) and an eye-catching user interface (UI). Great design tells a story that makes users feel understood, comfortable, and delighted to interact with your product, and we partner with businesses to make sure their ideas stand out and thrive in the marketplace.",
    sections: [
      {
        heading: "UI vs. UX",
        body: "UI is the bridge between your app's functionality and its users — it's the first thing they see, and the first impression it creates can make or break the entire experience. But UI alone isn't enough: UX ensures every interaction feels smooth, efficient, and enjoyable. Together, these two elements create a memorable, satisfying experience that keeps users coming back.",
      },
      {
        heading: "Our Approach",
        body: "Our design process starts with understanding your users — their needs, preferences, and behavior — so we can design interfaces that speak directly to them. From there, we wireframe and prototype the user's journey before any code is written, design visuals that are chosen with purpose and aligned to your brand, and rigorously test with real users so the product that reaches the market is optimized for the best possible experience.",
      },
    ],
    closing:
      "We're more than a service provider — we're a partner in your journey toward success. With experience across industries, from tech startups to global enterprises, we're committed to bringing your vision to life with creativity, innovation, and precision, crafting experiences that tell your brand's story and connect with users on a deeper level.",
    capabilities: [
      "User research and behavioral analysis",
      "Wireframing and interactive prototyping",
      "Visual and interaction design aligned to your brand",
      "Usability testing and iterative refinement",
      "Design systems for consistent, scalable interfaces",
    ],
    deliverables: [
      "User research findings and personas",
      "Wireframes and clickable prototypes",
      "Production-ready UI designs and design system",
      "Usability test reports with prioritized fixes",
    ],
    outcomes: [
      "Higher user trust, retention, and satisfaction",
      "Fewer costly design changes after development starts",
      "A consistent brand experience across every touchpoint",
    ],
  },
  {
    slug: "full-stack-development",
    icon: Code2,
    name: "Full Stack Development",
    shortDescription:
      "End-to-end web, mobile, and API development — front end through database — for startups and enterprises.",
    description:
      "In today's fast-evolving digital landscape, businesses need flexible, robust solutions that let them adapt quickly, innovate, and scale efficiently. You might have a great idea for a web or mobile application that could transform your industry — but without the right technology and a reliable development process, that idea may never reach its full potential.\n\nThat's where PS Collaborations comes in. With over 20 years of experience in the industry, our team of full-stack developers specializes in building complete, scalable solutions tailored to the diverse needs of businesses across industries. Whether you need a responsive mobile app, a secure web application, or custom software, our full-stack expertise covers the whole spectrum — from front-end interfaces to back-end systems and databases.",
    sections: [
      {
        heading: "Why Full Stack Development?",
        body: "Full-stack development means being able to work on both the front end (what customers see) and the back end (what happens behind the scenes). With a full-stack team, one group manages the entire development process — reducing complexity, increasing efficiency, and cutting costs. Take an e-commerce platform: customers need an intuitive, engaging interface to browse products, while a strong back-end foundation manages inventory, payment gateways, and customer authentication, all while keeping data secure and the system scalable. Our full-stack developers handle every part of that experience, making sure each piece works together seamlessly.",
      },
    ],
    closing:
      "We understand that every business is unique, so our approach isn't one-size-fits-all — we take the time to understand your goals, challenges, and audience, and design solutions that align with your vision. Whether you're a startup building your first MVP or an established enterprise modernizing legacy systems, our full-stack developers will build the right solution to drive your success.",
    capabilities: [
      "Front-end development with React, Angular, and Vue.js",
      "Back-end development in Node.js, Python, Java, and PHP",
      "Third-party API integration (payment gateways, CRMs, custom APIs)",
      "Database design and management (MySQL, PostgreSQL, MongoDB)",
      "MEAN stack development (MongoDB, Express.js, Angular, Node.js) for end-to-end JavaScript builds",
      "DevOps and CI/CD pipelines with Docker, Kubernetes, and Jenkins",
    ],
    deliverables: [
      "Production-ready web and mobile applications",
      "Documented APIs and integration layers",
      "Automated CI/CD pipelines for build, test, and deploy",
      "Technical documentation and architecture diagrams",
    ],
    outcomes: [
      "Enterprise-grade security built into every engagement",
      "Architecture that scales as your business grows",
      "24/7 support whenever you need it",
      "Industry-standard coding practices and delivery methods",
    ],
  },
  {
    slug: "cyber-security-services",
    icon: ShieldCheck,
    name: "Cyber Security Services",
    shortDescription:
      "Safeguarding your business, one step at a time — modernization, cloud security, threat detection, and risk management.",
    description:
      "Your business is thriving, customers are happy, and operations are running smoothly. But behind the scenes, in the digital world, unseen threats are lurking, waiting to exploit vulnerabilities in your systems. It's a challenge every modern business faces — at PS Collaborations, we're here to make sure those threats never get the chance.\n\nWe don't just offer security solutions; we partner with you to build an unbreakable defense around your business. Our mission is simple: protect your digital assets so you can focus on what you do best — growing your business.",
    sections: [
      {
        heading: "Step 1: Core Modernization",
        body: "Every journey begins with a strong foundation. We assess your current setup, identify vulnerabilities, and modernize core systems that have started to show their age — strengthening them against evolving threats while boosting performance, so your business becomes faster, more efficient, and ready for what's next.",
      },
      {
        heading: "Step 2: Digital Transformation",
        body: "As your business evolves, so should your technology. From cloud migration to upgrading outdated systems, we make sure every digital move you make is a secure one — helping you minimize risk while maximizing the rewards of modern, streamlined operations.",
      },
      {
        heading: "Step 3: Security Automation",
        body: "Threats don't wait, and neither should your response. Using advanced AI and machine learning, we monitor your systems around the clock, detecting and neutralizing threats in real time — so you can rest easy knowing your business is protected, even from sophisticated attacks.",
      },
      {
        heading: "Step 4: Securing the Internet of Things",
        body: "Every connected device in your business — smart machines, sensors, tablets — is a potential entry point for attackers. We secure your entire Internet of Things footprint, from small sensors to industrial systems, protecting every device against unauthorized access.",
      },
      {
        heading: "Step 5: Risk Management",
        body: "Even the most secure systems can't afford to be complacent, and new threats emerge every day. We help you stay ahead of them — assessing vulnerabilities, identifying risks, and building mitigation strategies tailored to your business, so we're preventing disruptions, not just responding to them.",
      },
    ],
    closing:
      "We don't believe in one-size-fits-all solutions. We listen to your unique requirements and build security strategies tailored to your business — bringing advanced AI and automation to the core of our defense, backed by an experienced team that anticipates threats rather than just reacting to them.",
    capabilities: [
      "Core systems assessment and security modernization",
      "Secure cloud migration and legacy system upgrades",
      "AI/ML-driven real-time threat detection and response",
      "IoT and connected-device security",
      "Risk assessment and mitigation planning",
    ],
    deliverables: [
      "Vulnerability assessment and remediation roadmap",
      "Hardened, continuously monitored infrastructure",
      "Incident detection and response playbooks",
      "Documented risk register and mitigation plan",
    ],
    outcomes: [
      "Fewer exploitable vulnerabilities across your systems",
      "Faster detection and response to active threats",
      "Confidence to pursue cloud and digital initiatives securely",
    ],
  },
  {
    slug: "network-administration",
    icon: Network,
    name: "Network Administration",
    shortDescription:
      "Reliable network design, monitoring, and support that keeps your infrastructure running without disruption.",
    description:
      "We design, monitor, and maintain the network infrastructure your business runs on — from internal LAN/WAN setups to secure remote access — so connectivity issues don't become business interruptions. Our team handles the day-to-day administration so yours doesn't have to.",
    sections: [
      {
        heading: "Why Network Administration Matters",
        body: "Your network is the nervous system of your business — when it goes down, so does everything that depends on it. We take day-to-day ownership of your network infrastructure, from internal LAN/WAN setups to firewalls, routers, and secure remote access, so small issues get caught and fixed before they turn into outages that cost you time and money.",
      },
    ],
    closing:
      "Whether you're scaling to a new office, supporting a growing remote workforce, or just tired of firefighting connectivity issues, our team keeps your network running quietly in the background — so you can focus on running your business, not your infrastructure.",
    capabilities: [
      "Network design, setup, and configuration (LAN/WAN/VPN)",
      "Proactive monitoring and performance tuning",
      "Firewall, router, and switch administration",
      "Remote access and secure connectivity management",
      "Incident response and troubleshooting support",
    ],
    deliverables: [
      "Documented network architecture and configuration",
      "Monitoring dashboards and uptime reporting",
      "Defined incident response and escalation procedures",
      "Regular maintenance and patching schedules",
    ],
    outcomes: [
      "Fewer unplanned outages and connectivity issues",
      "Faster resolution when incidents do occur",
      "Infrastructure that scales as your team grows",
    ],
  },
];

export type TeamMember = {
  name: string;
  title: string;
  photo?: string;
};

export const TEAM: TeamMember[] = [
  {
    name: "Praveen Kumar Chethala",
    title: "CEO & Founder",
    photo: "/images/team/ceo.png",
  },
  {
    name: "Mohini Kumari",
    title: "HR Business Partner (HRBP)",
    photo: "/images/team/hrbp.png",
  },
  {
    name: "Tejaswini",
    title: "Talent Acquisition Executive",
    photo: "/images/team/tejaswini.png",
  },
  { name: "Harshith", title: "Security Analyst" },
  { name: "Varun", title: "Penetration Tester" },
  { name: "Mahipal", title: "SOC Engineer" },
  { name: "Aswitha", title: "Cyber Security Consultant" },
  { name: "Sanjay", title: "Security Operations Lead" },
];

export type Testimonial = {
  quote: string;
  name: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "PS Collaborations' application and integration work gave us real efficiency gains — systems that used to require manual reconciliation now just work together.",
    name: "Ravi Kumar",
  },
  {
    quote:
      "Their data visualization and analytics work changed how fast we make decisions — we go from raw numbers to a clear call in minutes, not days.",
    name: "Sneha Mehta",
  },
  {
    quote:
      "The digital solutions team helped us operate like a true high-performance enterprise, without the overhead of building that capability in-house.",
    name: "Arjun Patel",
  },
  {
    quote:
      "Working with PS Collaborations has been a seamless experience from day one — their team is well-trained, motivated, and genuinely invested in getting it right.",
    name: "Priya Reddy",
  },
];

export const WHY_US = [
  {
    icon: Handshake,
    title: "Committed to Your Success",
    description:
      "We treat every engagement as a long-term partnership, not a one-off project — scoping honestly and staying accountable to the outcome you hired us for.",
  },
  {
    icon: Code2,
    title: "World-Class Designers & Developers",
    description:
      "Every client gets engineers and designers who've shipped production work across AI, full-stack, data, and UI/UX — not generalists learning on the job.",
  },
  {
    icon: Headset,
    title: "Dedicated Support Team",
    description:
      "A dedicated support team is on hand for every issue, from a quick question to a critical incident, so problems get resolved instead of escalated.",
  },
  {
    icon: TrendingUp,
    title: "Big, Quantifiable Impact",
    description:
      "We measure success the way you do — in outcomes you can point to, not just hours billed or tickets closed.",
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
  /** One of CAREER_CATEGORIES, or a custom category added when posting a job. */
  category: string;
  location: string;
  type: string;
  experience: string;
  /** Disclosed pay range/budget, where the source listing stated one. */
  salary?: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  /** Flags a just-added opening for the "Latest Openings" section on the careers page. */
  isNew?: boolean;

  // Set by the Post a Job form (absent on the jobs written in this file).
  jobTypes?: string[];
  typeNote?: string;
  hiringTimeline?: string;
  openings?: number;
  pay?: { mode: string; min: string; max: string; rate: string; text: string };
  benefits?: string[];
  contactEmail?: string;
  contactPhone?: string;
};

const UNSORTED_CAREER_ROLES: CareerRole[] = [
  {
    id: "voice-semi-voice-process",
    title: "Voice and Semi-Voice Process Associate",
    category: "Voice/Support",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "Freshers welcome (12th grade & above)",
    description:
      "PS Collaborations is hiring across its voice and semi-voice customer service processes in Hyderabad, handling inbound/outbound calls and call-plus-data-entry interactions for client programs.",
    responsibilities: [
      "Handle inbound and outbound voice and semi-voice (call + data entry) interactions per process guidelines",
      "Log interactions accurately in the client's CRM/ticketing tool",
      "Meet quality, AHT, and resolution benchmarks",
      "Escalate complex cases to the appropriate specialist team",
    ],
    requirements: [
      "Minimum 12th grade education and above",
      "Strong communication skills in English, Hindi, Assamese, or Kannada",
      "Customer-focused attitude",
      "Comfortable working in rotational shifts where required",
    ],
  },
  {
    id: "chat-support-specialist",
    title: "International Chat Support Specialist (Non-Voice)",
    category: "Voice/Support",
    location: "Hyderabad, Telangana",
    type: "Full-time",
    experience: "6+ months preferred; freshers with strong communication encouraged",
    description:
      "Deliver real-time chat support to international customers — handling inquiries and complaints, resolving issues, and building customer rapport — across 24/7 rotational shifts, 100% from the office.",
    responsibilities: [
      "Provide real-time chat support to international customers, addressing inquiries and complaints promptly and professionally",
      "Resolve customer issues per established guidelines, ensuring successful resolutions and satisfaction",
      "Build rapport with customers to strengthen relationships and improve their overall experience",
      "Handle objections effectively and identify opportunities to support the business",
      "Manage multiple concurrent chat interactions calmly and professionally",
    ],
    requirements: [
      "Graduate or undergraduate (candidates currently pursuing a degree are not eligible)",
      "6+ months of experience in international chat support preferred; freshers with excellent written communication are also encouraged to apply",
      "Strong customer service skills with the ability to communicate effectively via chat",
      "Willingness to work night, late-night, and rotational shifts (24/7 support)",
      "Immediate joiners preferred",
    ],
  },
  {
    id: "telecalling-executive",
    title: "Telecalling Executive (Female)",
    category: "Voice/Support",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "Prior telecalling experience, particularly in banking/financial services",
    description:
      "Make outbound calls to prospective customers to present mortgage and housing loan solutions, convert leads into sales, and keep CRM records accurate and up to date.",
    responsibilities: [
      "Make outbound calls to prospective customers to assess needs and share suitable product information",
      "Present mortgage and housing loan solutions matched to each prospect's needs",
      "Handle customer inquiries, resolve issues, and address concerns",
      "Maintain accurate call records and customer information in the CRM",
      "Follow up on new and existing leads to drive sales conversions",
      "Consistently meet or exceed daily, weekly, and monthly lead-generation and sales targets",
    ],
    requirements: [
      "Minimum education: 12th pass or equivalent",
      "Proven telecalling experience, particularly in banking and financial services",
      "Fluent in English, Hindi, and Telugu with strong verbal communication skills",
      "Ability to handle rejection and manage stressful situations",
      "Proficiency with computer applications and CRM software",
    ],
  },
  {
    id: "senior-sales-operations-manager",
    title: "Senior Sales Operations Manager",
    category: "Sales",
    location: "Hyderabad, India (Hybrid)",
    type: "Full-time",
    experience: "8+ years in Sales Operations/Enablement (4+ years in management)",
    description:
      "Lead sales enablement, process optimization, and sales technology integration for the Life Sciences & Healthcare division, with Salesforce experience and a strong sales operations background.",
    responsibilities: [
      "Develop and implement sales technology programs to boost efficiency",
      "Continuously optimize sales processes with innovative solutions",
      "Lead sales technology adoption and ensure data accuracy",
      "Provide advanced training to the sales team",
      "Track KPIs to measure the impact of sales initiatives",
    ],
    requirements: [
      "Master's degree in Business, Marketing, or Technology (MBA preferred)",
      "8+ years of experience in Sales Operations or Sales Enablement, with 4+ years in a management role",
      "Expertise in Salesforce and sales technology tools",
      "Strong leadership, communication, and analytical skills",
    ],
  },
  {
    id: "global-sales-manager",
    title: "Global Sales Manager / Business Development Manager",
    category: "Sales",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "10+ years in sales/business development (IT services)",
    description:
      "Drive revenue growth and expand market presence with a focus on the USA Federal Government sector — owning sales strategy, client relationships, team leadership, and business development.",
    responsibilities: [
      "Build and execute sales strategies to hit revenue targets and grow market share, including within the USA Federal Government sector",
      "Build and maintain strong relationships with key decision-makers and tailor proposals to client needs",
      "Lead, train, and mentor a sales team, and track performance against targets",
      "Manage the sales process end-to-end, from lead generation through contract negotiation and closing",
      "Pursue new business opportunities and partnerships to widen market reach",
      "Prepare and analyze sales reports, keeping leadership updated on performance and pipeline",
    ],
    requirements: [
      "Bachelor's degree in Business Administration, Marketing, or a related field",
      "10+ years in sales or business development within the IT services industry",
      "Strong understanding of USA Federal Government contracting and procurement",
      "Proven record of hitting sales targets, with experience leading sales teams",
      "Proficiency in Salesforce automation and CRM tools",
      "Experience selling IT services to the USA Federal Government is preferred",
    ],
  },
  {
    id: "bid-manager",
    title: "Bid Manager",
    category: "Sales",
    location: "Madhapur, Hyderabad, India",
    type: "Full-time",
    experience: "10+ years in federal bid management (IT services)",
    description:
      "Lead bid strategy and the full proposal process for federal government and IT services contracts, producing timely, high-quality, compliant proposals.",
    responsibilities: [
      "Develop and run bid strategies for federal government and IT services contracts",
      "Analyze RFPs, RFQs, and procurement documents to build complete bid plans",
      "Lead proposal development, manage teams, and coordinate input across departments",
      "Ensure proposals meet federal regulations, client needs, and company standards",
      "Apply practices that raise proposal win rates and manage post-submission activity",
    ],
    requirements: [
      "10+ years in federal bid management within IT services",
      "Expertise in federal contracting, IDIQ, GWAC, and GSA contracts",
      "Deep knowledge of FAR, DFARS, and federal procurement processes",
      "Bachelor's degree in Business, Marketing, IT, or a related field",
      "Strong communication, project management, and organizational skills",
    ],
  },
  {
    id: "sales-executive",
    title: "Sales Executive – Housing and Mortgage Loans",
    category: "Sales",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "1.5+ years in housing/mortgage loan sales",
    description:
      "Build and execute sales strategies for housing and mortgage loan products, maintaining client relationships and staying on top of market trends and compliance requirements.",
    responsibilities: [
      "Develop and carry out sales strategies to meet or exceed targets",
      "Build and maintain strong client relationships",
      "Analyze market trends and competitor activity",
      "Complete tasks independently and submit reports on time",
      "Ensure compliance with regulations and company policies",
    ],
    requirements: [
      "1.5+ years of experience in housing/mortgage loan sales",
      "Strong knowledge of mortgage products and market trends",
      "Proven ability to meet or exceed sales targets",
      "Excellent communication, negotiation, and leadership skills",
    ],
  },
  {
    id: "business-development-executive-bde",
    title: "Business Development Executive (BDE)",
    category: "Sales",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "2–4 years in business development",
    description:
      "Generate leads through networking, cold calling, and email campaigns, and build client and partner relationships in support of sales targets.",
    responsibilities: [
      "Identify and generate leads through networking, cold calling, and email campaigns",
      "Build and maintain relationships with key clients and partners",
      "Develop and carry out sales strategies to hit targets",
    ],
    requirements: [
      "Proven experience as a Business Development Executive or in a similar role",
      "Strong verbal and written communication skills in English",
      "Excellent networking and negotiation skills",
      "Ability to work independently and manage time well",
    ],
  },
  {
    id: "front-desk-executive",
    title: "Front Desk Executive",
    category: "Operations",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "1–3 years in a customer service or administrative role",
    description:
      "Run the front office and provide administrative support to clients, students, and visitors — the first point of contact for inquiries about services and day-to-day office operations.",
    responsibilities: [
      "Be the main point of contact for visitors, students, and clients, with a welcoming, professional experience",
      "Handle phone calls, emails, and walk-in inquiries about company services",
      "Give accurate, timely information on services, educational programs, admissions, and visa processes",
      "Schedule and manage appointments for counseling sessions with education consultants",
      "Maintain and update client and student records and databases",
      "Support the consultancy team by following up with potential clients and enrolled students",
    ],
    requirements: [
      "Bachelor's degree in any discipline",
      "1–3 years of experience in a customer service or administrative role, ideally in education or consulting",
      "Strong English communication, written and verbal",
      "Proficiency in Microsoft Office (Word, Excel, PowerPoint)",
      "Basic knowledge of education systems and visa processes is an added advantage",
    ],
  },
  {
    id: "contracts-manager",
    title: "Contracts Manager",
    category: "Operations",
    location: "Madhapur, Hyderabad, India",
    type: "Full-time",
    experience: "10+ years in contract management (IT/federal contracting)",
    description:
      "Run the full contract lifecycle for IT and federal contracts — drafting, negotiating, and ensuring compliance — while managing risk and coordinating across internal and external stakeholders.",
    responsibilities: [
      "Manage the contract lifecycle, including drafting, reviewing, negotiating, and executing IT and federal contracts",
      "Ensure contracts comply with federal regulations (e.g. FAR, DFARS) and company policy",
      "Develop and implement compliance policies and procedures",
      "Identify and reduce contract risks, recommending risk management steps",
      "Keep accurate contract records and oversee contract performance reviews",
    ],
    requirements: [
      "10+ years in contract management, with IT services and federal contracting experience",
      "Bachelor's degree in Business Administration, Contract Management, Law, or a related field; CPCM/CCMP preferred",
      "Deep knowledge of federal procurement regulations",
      "Proven experience negotiating and managing complex contracts",
      "Proficiency in contract management software",
    ],
  },
  {
    id: "junior-counselor",
    title: "Junior Counselor",
    category: "Operations",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "Freshers welcome; prior counseling/sales experience a plus",
    description:
      "Guide students and channel partners through international study options — from university selection to the visa process — as part of an overseas education counseling and sales team.",
    responsibilities: [
      "Counsel students and channel partners on international study options",
      "Give accurate, timely information on admissions, scholarships, and visa processes",
      "Help students choose a university and program that fit their background and goals",
      "Build and maintain relationships with students, channel partners, and overseas universities",
      "Use sales skills to turn inquiries into student applications",
    ],
    requirements: [
      "Fluent in English, Telugu, and Hindi",
      "Excellent interpersonal, verbal, and written communication skills",
      "Freshers welcome; prior counseling or sales experience is a plus but not required",
      "Strong time-management and organizational skills",
      "Able to work under pressure and handle many queries efficiently",
    ],
  },
  {
    id: "overseas-education-counsellor",
    title: "Overseas Education Counsellor (UK & Europe)",
    category: "Operations",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "2–10 years in overseas education counseling (UK & Europe)",
    description:
      "Guide students through every stage of studying in the UK and Europe — from profile assessment and university selection through visa filing and pre-departure preparation.",
    responsibilities: [
      "Assess academic background, career goals, and finances to find suitable options abroad",
      "Recommend UK and European universities and courses that fit each student",
      "Guide students through application documents and submission, accurately and on time",
      "Explain tuition fees, scholarships, and loan options",
      "Oversee visa applications, ensuring documents and rules are met",
      "Run pre-departure orientation sessions on academic, cultural, and personal preparation",
    ],
    requirements: [
      "2–10 years of relevant overseas education counseling experience, focused on the UK & Europe",
      "Strong understanding of UK and European education systems, visa rules, and admissions processes",
      "Excellent communication and interpersonal skills for working with students, parents, and institutions",
      "Able to manage many student profiles at once in a fast-paced setting",
    ],
  },
  {
    id: "senior-student-counselor",
    title: "Senior Student Counselor",
    category: "Operations",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "3+ years in overseas education counseling",
    description:
      "Advise students on overseas education — degree and career choices, university recommendations, admissions coordination, and visa guidance — while carrying sales and revenue targets.",
    responsibilities: [
      "Advise on degree choices, career paths, and admission requirements",
      "Recommend universities based on each student's profile and build personalized global career strategies",
      "Coordinate with the admissions department so students are admitted on time",
      "Build relationships with prospective students through value-added services",
      "Meet assigned sales/revenue targets and keep CRM records up to date",
      "Organize in-house events for university delegate visits and present to students in boardroom settings",
    ],
    requirements: [
      "3+ years of experience in the same industry",
      "Knowledge of visa processes for countries such as the USA, UK, Australia, and Canada",
      "Familiarity with study-abroad processes, university admissions, and eligibility tests",
      "Strong interpersonal skills; fluent in English and the local language, written and verbal",
    ],
  },
  {
    id: "processing-executive-b2b-overseas-education",
    title: "Processing Executive – B2B Overseas Education",
    category: "Operations",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "2–8 years in application processing/overseas education",
    description:
      "Manage the student application process for channel partners — checking documents, shortlisting universities, and keeping partners supported on timelines to raise conversion rates.",
    responsibilities: [
      "Review and manage student applications for completeness",
      "Shortlist suitable universities based on student profiles",
      "Give channel partners accurate information on eligibility, scholarships, and deadlines",
      "Coordinate with other teams for smooth process flow",
      "Communicate regularly with channel partners and gather feedback",
      "Prepare reports on turnaround times and conversion rates",
    ],
    requirements: [
      "2–8 years of experience in application processing or overseas education",
      "Strong attention to detail and document-review skills",
      "Good communication skills for regular partner coordination",
      "Comfortable working to daily, weekly, and monthly process cadences",
    ],
  },
  {
    id: "manufacturing-engineer",
    title: "Manufacturing Engineer",
    category: "Operations",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "Open to freshers and experienced engineers",
    description:
      "Oversee and improve production processes at the Hyderabad facility, focused on optimizing die and mold design and related manufacturing procedures.",
    responsibilities: [
      "Innovate and optimize die and mold designs and related manufacturing processes to improve efficiency and quality",
      "Develop and implement strategies to reduce material waste and minimize part rejections",
      "Work with cross-functional teams, including engineers and production staff, on developing and producing new products",
      "Drive continuous improvement to raise product quality, consistency, and overall production performance",
    ],
    requirements: [
      "PhD, Master's, Bachelor's, or Diploma in Engineering or a related field",
      "Freshers and experienced professionals are both encouraged to apply",
      "Strong passion for problem-solving, innovation, and process improvement in manufacturing",
    ],
  },
  {
    id: "financial-analyst",
    title: "Financial Analyst",
    category: "Operations",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "1–2 years in financial analysis/accounting",
    description:
      "Support financial operations through accurate financial reporting, invoicing, and accounts receivable, with analysis that drives business insight and smoother finance processes.",
    responsibilities: [
      "Prepare and analyze financial statements so they are accurate and compliant with accounting principles",
      "Manage accounts receivable and invoicing, including billing and reconciling discrepancies",
      "Assist with month-end closing so financial data is timely and accurate",
      "Use Microsoft Excel and accounting software (e.g. QuickBooks, Xero) for analysis and reporting",
      "Work with cross-functional teams to resolve financial discrepancies and improve processes",
    ],
    requirements: [
      "Bachelor's degree in Accounting, Finance, or a related field (preferred)",
      "1–2 years of experience in a financial analyst or accounting role",
      "Proficiency in Microsoft Excel and accounting software (QuickBooks, Xero)",
      "Familiarity with accounts receivable, invoicing, and financial reconciliation",
      "Strong analytical and problem-solving ability with attention to detail",
    ],
  },
  {
    id: "chief-operating-officer-coo",
    title: "Chief Operating Officer (COO)",
    category: "Leadership",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "Proven senior executive experience (COO in education consultancy preferred)",
    description:
      "Lead the B2B channel-partner network for an overseas education consultancy — owning strategy, contracts, business development, processing operations, finance, HR, and partner relations, reporting to the Board of Directors.",
    responsibilities: [
      "Set and execute business strategy, identifying B2B network growth opportunities",
      "Oversee contract negotiations and management with universities and channel partners",
      "Lead onboarding of new channel partners and exclusive deals, setting performance targets",
      "Supervise student application processing and channel-partner support operations",
      "Develop and manage budgets, oversee financial reporting, and manage commission structures",
      "Maintain relationships with universities, channel partners, and investors; report progress to the Board",
    ],
    requirements: [
      "Proven senior executive experience, preferably as a COO in education consultancy or a related industry",
      "Strong leadership and management skills, with a record of driving business growth and profitability",
      "In-depth understanding of B2B networks, channel-partner management, and contract negotiation",
      "Strong financial acumen, including budgets, P&L, and financial reporting",
      "Strong communication, negotiation, and stakeholder-management skills",
    ],
  },
  {
    id: "sap-is-utility-fi-ca-consultant",
    title: "SAP IS-Utility FI-CA Consultant",
    category: "Technology",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "3–7 years configuring SAP IS-U FI-CA (2+ implementation projects as lead)",
    description:
      "Lead SAP IS-U / FI-CA configuration and design for the utilities sector (electricity, gas, or water) — running workshops and blueprints, designing processes, testing, and supporting defect management.",
    responsibilities: [
      "Bring functional knowledge and hands-on experience in the electricity, gas, or water industry",
      "Lead business workshops and blueprint sessions; develop BBPs/BBDs, functional specs, and test scenarios",
      "Design core and customized business processes, applying ISU best practices",
      "Configure FI-CA events, dunning, collection strategy, payment integration, write-offs, and installment plans",
      "Define test scenarios for full business scope and run unit, cycle, and integration tests",
      "Communicate complex requirements clearly to technical and non-technical stakeholders; travel as required",
    ],
    requirements: [
      "3–7 years of hands-on experience configuring and designing the SAP IS-U FI-CA module",
      "At least two IS-U implementation projects as a lead consultant",
      "Broad understanding of utility business processes, both regulated and deregulated",
      "Strong knowledge of the Meter-to-Cash process and clearing strategies/rules",
      "Strong knowledge of month-end/period-end closing and FI-CA to FI-CO GL integration",
      "Graduate/Postgraduate/MBA with relevant SAP Utilities experience",
    ],
  },
  {
    id: "client-acquisition-manager-offline-digital-marketing",
    title: "Client Acquisition Manager – Offline & Digital Marketing",
    category: "Sales",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "Proven sales/BD experience in advertising or marketing",
    salary: "₹5–7 LPA, based on experience",
    description:
      "Bring new brands to Inkling Marketing, a 360° marketing and growth agency, and grow them into long-term accounts — recommending the right mix of ATL, BTL, and digital marketing and coordinating delivery across internal teams.",
    responsibilities: [
      "Prospect and win new clients through cold calling, LinkedIn outreach, networking, referrals, and meetings; build pipeline toward monthly revenue targets",
      "Recommend integrated offline campaigns (hoardings, transit/bus branding, auto-hood, society/lift branding, BTL activations) and digital services (Meta Ads, Google Ads, SEO, lead generation)",
      "Prepare proposals, media plans, quotations, and cost estimates; negotiate commercials and close deals at healthy margins",
      "Coordinate with vendors and execution teams on quotations, budgets, and timely delivery of offline campaigns",
      "Act as the client's main point of contact, coordinating with creative, performance, and operations teams",
      "Grow existing accounts through upselling and cross-selling offline and digital services",
    ],
    requirements: [
      "Proven sales or business development experience in advertising or marketing",
      "Working knowledge of both offline advertising and digital marketing services",
      "Strong communication, negotiation, presentation, and client-handling skills",
      "Proficiency in MS Excel, PowerPoint, and Google Sheets",
      "Existing network of brands, marketing heads, and business owners in Hyderabad is an advantage",
    ],
    isNew: true,
  },
  {
    id: "maintenance-cum-logistics-executive",
    title: "Maintenance cum Logistics Executive",
    category: "Operations",
    location: "Jubilee Hills, Hyderabad",
    type: "Full-time",
    experience: "2+ years",
    salary: "₹25,000 – ₹30,000 per month",
    description:
      "Handle both logistics operations and equipment/facility maintenance for Mrunalini Rao Arts & Design, a growing luxury fashion and apparel company.",
    responsibilities: [
      "Plan and manage the movement of goods in a smooth, cost-effective way",
      "Work with suppliers and transporters to ensure goods arrive on time, keeping proper shipment records",
      "Take care of regular maintenance of machines, equipment, and facilities",
      "Respond quickly to repair needs and inspect equipment regularly to avoid breakdowns",
      "Work with vendors and service providers for spare parts and repairs",
      "Follow safety rules and maintain workplace standards",
    ],
    requirements: [
      "B.Tech in Electrical and Electronics",
      "Minimum 2+ years of experience in logistics and/or maintenance",
      "Good problem-solving and analytical skills",
      "Ability to handle responsibilities independently",
      "Male candidates only (per client requirement)",
    ],
    isNew: true,
  },
  {
    id: "admission-counselor-pilot-training",
    title: "Admission Counselor – Pilot Training",
    category: "Operations",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "Relevant experience in admissions, education counseling, or consultative sales preferred",
    salary: "₹4.2–6 LPA, based on experience and last drawn salary",
    description:
      "Support student recruitment and admissions for pilot training programs — guiding aspiring pilots, explaining training opportunities, and converting prospective students into enrollments.",
    responsibilities: [
      "Counsel prospective students and parents on pilot training programs and aviation career pathways",
      "Explain course structures, eligibility criteria, admission procedures, and training requirements",
      "Understand students' career aspirations and recommend suitable programs",
      "Manage student inquiries, conduct follow-ups, and convert leads into confirmed admissions",
      "Maintain accurate inquiry records and admission trackers",
      "Achieve enrollment targets and contribute to overall admission growth",
    ],
    requirements: [
      "Excellent verbal communication, presentation, and interpersonal skills",
      "Strong counseling, persuasion, and lead-conversion abilities",
      "Target-oriented approach with effective follow-up and relationship-management skills",
      "Experience in aviation training, pilot training admissions, or education counseling is an advantage",
    ],
    isNew: true,
  },
  {
    id: "sales-executive-corporate-gifting",
    title: "Sales Executive – Corporate Gifting",
    category: "Sales",
    location: "Hyderabad, Telangana",
    type: "Full-time",
    experience: "1+ years in corporate gifting sales",
    salary: "Based on experience and last drawn salary, plus performance-based incentives",
    description:
      "Develop corporate client relationships, generate business opportunities, and drive sales of customized corporate gifting solutions.",
    responsibilities: [
      "Identify and approach corporate clients for gifting requirements",
      "Generate leads through calls, emails, networking, and client meetings",
      "Promote corporate gifts, customized merchandise, and promotional products",
      "Understand client requirements and suggest suitable gifting solutions",
      "Prepare quotations, negotiate pricing, and close sales deals",
      "Achieve monthly sales targets and expand the corporate client base",
    ],
    requirements: [
      "More than 1 year of experience in corporate gifting sales",
      "Experience in B2B sales, corporate sales, or customized gifting solutions",
      "Strong communication, negotiation, and client-handling skills",
      "Target-oriented mindset with good follow-up skills",
    ],
    isNew: true,
  },
  {
    id: "relationship-manager-mutual-fund-wealth-solutions",
    title: "Relationship Manager – Mutual Fund, Fixed Income & Wealth Solutions",
    category: "Sales",
    location: "Remote – Pan India",
    type: "Freelance",
    experience: "3–7 years in Mutual Funds, Wealth Management, Broking, or Financial Services",
    salary: "Retainer + success-based incentives/commission",
    description:
      "A freelance opportunity for Relationship Managers/Wealth Managers to build investor relationships, present fixed-income investment opportunities (NCDs, corporate debt), and facilitate investor onboarding, leveraging an existing sHNI/affluent investor network.",
    responsibilities: [
      "Identify, approach, and onboard potential investors for NCDs, fixed-income instruments, and corporate debt opportunities",
      "Leverage existing networks of sHNIs, affluent retail investors, and business owners",
      "Explain investment opportunities, product features, coupon rates, credit risks, and redemption terms",
      "Build referral networks with CAs, tax consultants, and financial planners",
      "Coordinate with operations for investor KYC, subscription documentation, and transaction processing",
      "Maintain a healthy investor pipeline against assigned business and onboarding targets",
    ],
    requirements: [
      "3–7 years of experience in Mutual Funds, Wealth Management, Broking, Asset Management, or Financial Services",
      "Experience as a Relationship Manager, Wealth Manager, Investment Advisor, or Independent Financial Advisor",
      "Strong understanding of Mutual Funds, Debt Funds, Bonds, and Fixed-Income Products",
      "Existing investor network or access to affluent retail and sHNI clients",
      "Self-motivated, entrepreneurial, and target-oriented approach",
    ],
    isNew: true,
  },
  {
    id: "senior-overseas-education-counsellor-europe",
    title: "Senior Overseas Education Counsellor – Europe",
    category: "Operations",
    location: "Ameerpet, Hyderabad, Telangana",
    type: "Full-time",
    experience: "3–5 years or above in overseas education counselling",
    salary: "₹7 LPA – ₹14 LPA, depending on experience and interview performance",
    description:
      "Guide students through their overseas education journey to European study destinations — from initial counselling and profile assessment to university selection, application processing, and visa guidance.",
    responsibilities: [
      "Counsel students interested in pursuing higher education in European countries",
      "Evaluate student profiles and recommend suitable universities, courses, and study destinations",
      "Guide students through admission requirements, eligibility criteria, and application documentation",
      "Provide guidance on visa procedures, documentation, and immigration requirements",
      "Follow up with prospective students and parents throughout the admission process",
      "Maintain accurate student records and coordinate with university representatives via CRM",
    ],
    requirements: [
      "Minimum 3–5 years of experience in overseas education counselling or a similar role",
      "Strong knowledge of European study destinations and international university admission processes",
      "Good understanding of student visa procedures and relevant immigration regulations",
      "Excellent student counselling, communication, and interpersonal skills",
      "Proficiency in CRM applications and student management systems",
    ],
    isNew: true,
  },
  {
    id: "customer-support-executive-hitech-city",
    title: "Customer Support Executive",
    category: "Voice/Support",
    location: "Hitech City, Hyderabad",
    type: "Full-time",
    experience: "1–5 years (minimum 1 year in Voice Process)",
    salary: "₹3 LPA – ₹4.75 LPA, depending on experience and interview performance",
    description:
      "Handle inbound customer queries for a reputed client, resolving concerns and delivering excellent customer service across 24/7 rotational shifts, with international voice process experience preferred.",
    responsibilities: [
      "Handle inbound customer queries professionally and efficiently",
      "Provide accurate information and resolve customer concerns",
      "Ensure high customer satisfaction through effective communication",
      "Follow company processes, policies, and quality standards",
      "Maintain accurate documentation of customer interactions",
      "Meet performance, productivity, and quality targets",
    ],
    requirements: [
      "Minimum 1 year of experience in a Voice Process; international voice process experience preferred",
      "Domestic voice process candidates may apply with excellent English communication",
      "Strong verbal and written communication and active listening skills",
      "Comfortable working 24/7 rotational shifts, including night shifts and rotational week-offs",
      "Freshers, healthcare experience, and AR calling experience are not eligible for this role",
    ],
    isNew: true,
  },
  {
    id: "service-engineer-technical-equipment-machinery",
    title: "Service Engineer – Technical Equipment & Machinery",
    category: "Operations",
    location: "Chengicherla, Near Boduppal, Hyderabad, Telangana",
    type: "Full-time",
    experience: "Freshers – 1 year",
    salary: "₹15,000 – ₹18,000 per month",
    description:
      "A field-based role installing, commissioning, servicing, troubleshooting, and performing preventive maintenance on technical equipment and machinery at customer locations for VSES India.",
    responsibilities: [
      "Install, commission, and maintain technical equipment and machinery at customer locations",
      "Identify technical faults and perform basic troubleshooting",
      "Handle equipment servicing, repairs, and preventive maintenance",
      "Visit customer sites to resolve equipment-related service issues",
      "Maintain service reports, maintenance records, and technical documentation",
      "Follow technical instructions and safety procedures during installation and servicing",
    ],
    requirements: [
      "ITI or Diploma in Mechanical, Electrical, or a relevant technical discipline",
      "Freshers and candidates with up to 1 year of experience are eligible",
      "Basic understanding of machinery, electrical systems, and technical equipment",
      "Willingness to travel to customer locations for field-service assignments",
      "Must own a two-wheeler and hold a valid driving licence",
    ],
    isNew: true,
  },
  {
    id: "sales-executive-b2b-automotive-workshop-solutions",
    title: "Sales Executive – B2B Sales | Automotive Workshop Solutions",
    category: "Sales",
    location: "Hyderabad, Telangana",
    type: "Full-time",
    experience: "1–5 years in B2B Sales, Field Sales, or Business Development",
    description:
      "Drive business growth through B2B sales, new customer acquisition, and relationship management for VSES India, promoting automotive workshop equipment, machinery, and tools to workshops, dealers, and fleet operators.",
    responsibilities: [
      "Identify and generate new business opportunities through field sales, market visits, and client references",
      "Acquire new B2B customers and build relationships with workshops, dealerships, and fleet operators",
      "Promote and sell automotive workshop equipment, machinery, tools, and related solutions",
      "Conduct client meetings, product demonstrations, and sales presentations",
      "Prepare and follow up on quotations, proposals, and commercial discussions",
      "Achieve assigned monthly and quarterly sales targets and manage existing accounts for repeat business",
    ],
    requirements: [
      "Graduate in any discipline; Diploma or BE in Mechanical Engineering preferred",
      "1–5 years of experience in B2B Sales, Field Sales, or Business Development",
      "Experience in automotive equipment, workshop machinery, or technical sales is an added advantage",
      "Strong communication, negotiation, and presentation skills",
      "Willingness to travel across Hyderabad and other locations in Telangana",
    ],
    isNew: true,
  },
  {
    id: "hr-executive-group-hr-generalist",
    title: "HR Executive (Group HR Generalist)",
    category: "Operations",
    location: "Hyderabad (On-site; occasional visits)",
    type: "Full-time, 6 days/week",
    experience: "2–5 years (HR Generalist/Ops)",
    salary: "₹3.0 – ₹4.5 LPA (Fixed)",
    description:
      "Own end-to-end (hire-to-retire) HR operations across group companies for North Forge, ensuring compliant statutory administration, timely recruitment execution, and accurate HR reporting.",
    responsibilities: [
      "Execute full-cycle talent acquisition including lateral hiring, bulk drives, and campus recruitment",
      "Manage employee onboarding, background documentation, probation tracking, and exit formalities",
      "Administer HRMS/ATS platforms, attendance, leave balances, and monthly payroll inputs",
      "Maintain statutory compliance across PF, ESI, PT, gratuity, Shops & Establishments Act, and POSH",
      "Publish monthly HR MIS dashboards and support employee relations with strict confidentiality",
    ],
    requirements: [
      "MBA/PGDM in HR or graduate with relevant HR generalist experience",
      "End-to-end HR operations experience, including bulk/campus hiring",
      "Statutory compliance awareness and strong MS Excel/Google Sheets skills (lookups, pivot tables)",
      "Fluency in English and Telugu, with high confidentiality",
      "Familiarity with Keka, Zoho People, greytHR, or Darwinbox is preferred",
    ],
    isNew: true,
  },
  {
    id: "inside-sales-executive-telecaller",
    title: "Inside Sales Executive / Telecaller",
    category: "Sales",
    location: "Hyderabad (On-site)",
    type: "Full-time, 6 days/week",
    experience: "0–3 years (freshers welcome)",
    salary: "₹2.0 – ₹3.5 LPA + uncapped incentives",
    description:
      "Convert qualified inbound enquiries into paid AI training program enrolments for ONROL through consultative career counselling and disciplined pipeline management.",
    responsibilities: [
      "Connect with inbound prospects promptly via phone and WhatsApp Business to assess learner career goals",
      "Counsel prospective learners on suitable AI training programs and close enrolments",
      "Uphold ethical standards — no false placement guarantees or unapproved fee commitments",
      "Log every call, note, and status update same-day in the CRM and dialer system",
      "Execute structured follow-ups and achieve monthly enrolment and revenue targets",
    ],
    requirements: [
      "Fluent spoken English and Telugu",
      "Strong discovery, active listening, objection handling, and closing skills",
      "Working knowledge of CRM tools, dialers, WhatsApp Business, and Excel/Google Workspace",
      "Genuine interest in AI careers (coding not required)",
      "Graduate preferred; freshers with exceptional communication skills are encouraged to apply",
    ],
    isNew: true,
  },
  {
    id: "business-development-executive-onrol",
    title: "Business Development Executive (BDE) – Institutional Training Partnerships",
    category: "Sales",
    location: "Hyderabad (Field role — Telangana & AP)",
    type: "Full-time",
    experience: "1–4 years in B2B/Institutional Sales",
    salary: "₹3.0 – ₹6.0 LPA + incentives + TA",
    description:
      "Acquire institutional and corporate training partnerships across Telangana and Andhra Pradesh for ONROL, closing signed MoUs/purchase orders with colleges and corporate HR/L&D teams.",
    responsibilities: [
      "Identify, prospect, and engage decision-makers across colleges (Principals, Deans, TPOs) and corporate HR/L&D teams",
      "Conduct stakeholder mapping and deliver persuasive in-person and virtual pitches",
      "Structure customized training proposals and negotiate commercial terms",
      "Close agreements and ensure seamless handover of signed MoUs/POs to the academic delivery team",
      "Maintain accurate CRM deal stages, activity logs, and revenue forecasts",
    ],
    requirements: [
      "Graduate/MBA; strong MBA freshers with high commercial acumen may be considered",
      "1–4 years of B2B or institutional sales experience",
      "Strong English presentation and business writing skills; fluent spoken Telugu",
      "Own two-wheeler with a valid driving licence; willing to travel 3–4 days/week with occasional overnight stays",
      "Existing college/TPO or corporate HR/L&D network is a plus",
    ],
    isNew: true,
  },
  {
    id: "in-house-ai-technical-trainer",
    title: "In-House AI Technical Trainer",
    category: "Technology",
    location: "Hyderabad (campus, client, office & virtual)",
    type: "Full-time",
    experience: "2–6 years (or 1+ year teaching plus strong AI builds)",
    salary: "₹3.0 – ₹5.0 LPA (Fixed) + travel allowance",
    description:
      "Deliver structured, hands-on AI training programs for college students, faculty, and corporate teams across in-person and virtual classrooms for ONROL.",
    responsibilities: [
      "Deliver 16–20 contact hours per week of practical AI workshops, bootcamps, and Faculty Development Programs",
      "Conduct live architectural demonstrations and guide step-by-step hands-on labs",
      "Debug participant code/workflows in real time",
      "Author and refine structured lab guides, capstone assessments, and post-training delivery reports",
    ],
    requirements: [
      "CS/IT/AI/Data degree preferred, or a demonstrated software/AI engineering and teaching track record",
      "Practical mastery of prompt/context engineering, workflow automation, RAG pipelines, AI agents, and AI-assisted coding",
      "At least one shipped AI build",
      "Strong live demo, debugging, and classroom management skills; fluent English",
      "Readiness to travel across Telangana & AP; spoken Telugu strongly preferred",
    ],
    isNew: true,
  },
  {
    id: "sme-lab-assistant",
    title: "Subject Matter Expert (SME) / Lab Assistant",
    category: "Technology",
    location: "Hybrid Hyderabad (selected remote tracks)",
    type: "Full-time or Contractual",
    experience: "Practical AI competence required",
    salary: "₹2.0 – ₹4.0 LPA",
    description:
      "Resolve learner technical escalations at root cause, debug student builds, review capstone projects, and support live labs and curriculum updates for ONROL's Accelerator, Generalist, and Architect pods.",
    responsibilities: [
      "Provide hands-on troubleshooting during rostered labs and daytime support shifts",
      "Evaluate and review submitted AI projects with clear, actionable feedback",
      "Document recurring learner bottlenecks and build internal support automations",
    ],
    requirements: [
      "Fluent English, patience, and strong debugging instincts",
      "Hands-on skills in prompting/context engineering, RAG/vector DBs, agents/MCP/connectors, Claude Code or Codex, and n8n",
      "Architect Pod track additionally requires Python/APIs, LangGraph or Claude Agent SDK, evals, guardrails, and Docker/CI-CD",
      "Spoken Telugu strongly preferred; prior teaching assistance or code review experience is a plus",
    ],
    isNew: true,
  },
  {
    id: "freelance-technical-trainers-school-college",
    title: "Freelance Technical Trainers (School & Technical College)",
    category: "Technology",
    location: "Hyderabad & Telangana/AP (in-person/virtual)",
    type: "Freelance (hourly/daily/monthly contract)",
    experience: "Demonstrated AI build and teaching ability",
    description:
      "Lead high-energy, live AI build sessions for school students, engineering college cohorts, or corporate teams for ONROL, coaching learners to deploy working applications across 70 openings (20 school, 50 technical college).",
    responsibilities: [
      "Facilitate live, interactive build workshops for K-12 learners or undergraduate engineering cohorts",
      "Guide participants through end-to-end prototyping, debugging, and live cloud deployment of AI applications",
      "Review learner project submissions and provide constructive mentorship",
      "Contribute to curriculum enhancements",
    ],
    requirements: [
      "Fluent Telugu and English; strong live teaching and systems thinking",
      "Practical command of prompting/context engineering, RAG/vector DBs, agents/MCP/connectors, and deployment tools",
      "Architect track additionally requires Python/APIs, LangGraph or Claude Agent SDK, and guardrails/injection defense",
      "Strong deployed project portfolio; public speaking/stage presence preferred",
    ],
    isNew: true,
  },
  {
    id: "content-strategist-short-form-video",
    title: "Content Strategist (Short-Form Video & Social)",
    category: "Operations",
    location: "Hyderabad Office & on-ground event sites",
    type: "Full-time",
    experience: "Proven short-form content and strategy track",
    description:
      "Own end-to-end content strategy, scripting, editorial calendar, publishing workflow, and growth analytics for ONROL's short-form AI education and event channels.",
    responsibilities: [
      "Develop the monthly content calendar and write high-retention hooks and explainer scripts",
      "Lead and coordinate the Content Pod (hosts, cinematographer, editor) for batch shoots (5–6 reels/day) with a 24-hour edit turnaround",
      "Manage cross-platform publishing and community engagement",
      "Deliver weekly channel performance analytics to refine content formats",
    ],
    requirements: [
      "Degree or background in Mass Communication, Media, Film, Design, or Digital Marketing",
      "Exceptional English hook/script writing and short-form storytelling skills",
      "Content calendar management and platform analytics experience",
      "Spoken Telugu strongly preferred; experience growing a personal or brand social channel is a plus",
    ],
    isNew: true,
  },
  {
    id: "sme-associate-intern-ai-technical-support",
    title: "SME Associate Intern (AI Technical Support)",
    category: "Technology",
    location: "Hyderabad Office (Full-time)",
    type: "Internship (3 months, extendable to 6)",
    experience: "Final-year or 2025–26 graduates",
    salary: "Paid internship (stipend to be confirmed)",
    description:
      "Support learners in ONROL's Accelerator and Generalist AI cohorts through hands-on lab assistance, project debugging, build reviews, and internal support automations.",
    responsibilities: [
      "Assist trainers during live hands-on AI labs and resolve student technical blockers in real time",
      "Review learner project submissions against rubrics with clear debugging guidance",
      "Log recurring technical issues and develop small internal workflow automations",
    ],
    requirements: [
      "B.Tech/BE (CSE, AI/ML, DS, IT), M.Tech, MCA, or B.Sc Computer Science",
      "Hands-on experience with prompt engineering, at least one basic RAG or AI agent project, and workflow automation (e.g. n8n)",
      "Web app deployment experience (e.g. Vercel); patience, debugging ability, and clear English",
      "Full-time availability by 21 December 2026",
    ],
    isNew: true,
  },
  {
    id: "hr-intern-talent-acquisition",
    title: "HR Intern (Talent Acquisition & People Operations)",
    category: "Operations",
    location: "Hyderabad Office (Full-time)",
    type: "Internship (3 months, extendable to 6)",
    experience: "Final-year or recent graduates",
    salary: "Paid internship (stipend to be confirmed)",
    description:
      "Support end-to-end recruitment coordination, campus relations, new-hire onboarding, and employee engagement initiatives at ONROL.",
    responsibilities: [
      "Maintain accurate daily recruitment trackers, screen applicant profiles, and schedule interviews",
      "Coordinate campus placement drives, candidate follow-ups, and pre-joining documentation checklists",
      "Assist with Day-1 onboarding logistics and internal employee engagement events",
    ],
    requirements: [
      "MBA (HR), BBA, or BA Psychology",
      "Fluent English and Telugu with strong candidate communication and disciplined follow-up",
      "Proficiency in spreadsheets/Google Workspace and organizational rigor",
      "Full-time availability by 21 December 2026",
    ],
    isNew: true,
  },
  {
    id: "bba-intern-field-sales-operations",
    title: "BBA Intern – Field Sales & Operations",
    category: "Sales",
    location: "Hyderabad Office & Field (Full-time)",
    type: "Internship (3 months, extendable to 6)",
    experience: "Final-year or recent graduates",
    salary: "Paid internship (stipend to be confirmed)",
    description:
      "Support institutional B2B sales visits and lead generation (Sales Track) or execute on-ground training workshops and event logistics (Operations Track) for ONROL.",
    responsibilities: [
      "Sales Track: accompany BDEs on institutional visits, capture decision-maker leads, and log same-day CRM updates",
      "Operations Track: confirm venue/AV/training logistics, manage on-ground registration, and track attendance and feedback",
      "Compile weekly visit/lead or operations reports",
    ],
    requirements: [
      "BBA, BCom, or BMS",
      "Fluent English and Telugu; structured follow-up and spreadsheet basics",
      "CRM adaptability and readiness for field/event travel",
      "Own two-wheeler with valid licence preferred for the Sales track",
    ],
    isNew: true,
  },
  {
    id: "content-pod-intern",
    title: "Content Pod Intern (Host, Camera, Editor & Writer)",
    category: "Operations",
    location: "Hyderabad Office & Event Sites (Full-time)",
    type: "Internship (3 months, extendable to 6)",
    experience: "Final-year or recent graduates",
    salary: "Paid internship (stipend to be confirmed)",
    description:
      "Produce high-engagement, short-form AI education reels and on-ground event content as part of ONROL's in-house production pod — host, cinematographer, editor, and writer tracks available.",
    responsibilities: [
      "Host: present bilingual Telugu/English AI explainers and cover live campus/corporate events",
      "Cinematographer: execute batch video shoots (5–6 reels/day) with strong framing and audio capture",
      "Editor: edit 15–60 second vertical reels within a 24-hour turnaround using Premiere Pro, DaVinci Resolve, or CapCut",
      "Writer/Channel Manager: craft hooks, manage the content calendar, and track weekly analytics",
    ],
    requirements: [
      "Background in Film, Media, Mass Communication, Theatre, Animation, or Design",
      "Fluency in Telugu and English (for host track); strong English writing (for writer track)",
      "Full-time availability by 21 December 2026",
    ],
    isNew: true,
  },
  {
    id: "manager-client-acquisition-b2b-sales-justconnect",
    title: "Manager – Client Acquisition (B2B Sales)",
    category: "Sales",
    location: "Hyderabad / Visakhapatnam",
    type: "Full-time",
    experience: "2–3 years in B2B sales",
    description:
      "A hunter role focused on new-logo acquisition for JustConnect, an AI-powered omnichannel business communication platform, across SME, mid-market, and enterprise accounts in Hyderabad and Visakhapatnam.",
    responsibilities: [
      "Identify, prospect, and acquire new corporate customers across SME, mid-market, and enterprise segments",
      "Build pipeline through cold calling, LinkedIn outreach, networking, and field visits",
      "Engage IT Heads, CXOs, and contact-centre heads to understand communication needs",
      "Pitch JustConnect solutions, partnering with Pre-Sales for demos and PoCs",
      "Prepare commercial proposals, negotiate pricing, and close deals against monthly/quarterly targets",
    ],
    requirements: [
      "Graduate; B.Tech preferred",
      "2–3 years of B2B or corporate sales experience with a proven record of new-client acquisition",
      "Strong prospecting, presentation, negotiation, and closing skills",
      "Experience selling Cloud Telephony, CPaaS, UCaaS, SaaS, or IT solutions is preferred",
      "Working knowledge of Zoho, Salesforce, or HubSpot is desirable",
    ],
    isNew: true,
  },
  {
    id: "pre-sales-specialist-justconnect",
    title: "Pre-Sales Specialist",
    category: "Technology",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "2–3 years in Pre-Sales/Solutions",
    salary: "₹5–7 LPA, based on experience",
    description:
      "Act as the technical partner to JustConnect's enterprise sales team — designing solutions, delivering demos and proof-of-concepts, and preparing proposals that support deal closure.",
    responsibilities: [
      "Run discovery sessions to understand customer workflows, volumes, integrations, and success criteria",
      "Translate requirements into solution designs, call flows, and scope documents",
      "Deliver tailored demonstrations of Cloud Telephony, IVR, AI Voice Bots, WhatsApp Business API, SMS, and RCS",
      "Plan and support Proof-of-Concepts, feasibility assessments, and RFP/RFQ responses",
      "Handle technical objections and security/compliance questions, ensuring a clear handover to delivery",
    ],
    requirements: [
      "B.Tech preferred",
      "2–3 years in pre-sales, solution consulting, or technical sales for SaaS/telecom products",
      "Working knowledge of cloud telephony, VoIP/SIP, IVR, CPaaS, messaging, or conversational AI",
      "Understanding of REST APIs and webhooks",
      "Experience with CRM integrations such as Zoho, Salesforce, HubSpot, or Freshdesk is desirable",
    ],
    isNew: true,
  },
  {
    id: "field-manager-recruitment-community-partnerships",
    title: "Field Manager – Recruitment & Community Partnerships",
    category: "Operations",
    location: "Hyderabad (extensive travel within AP & Telangana)",
    type: "Full-time",
    experience: "2–4 years",
    salary: "₹5–7 LPA, based on experience",
    description:
      "Identify and mobilise women candidates for PinkMiles, a women-driven mobility initiative, by building direct relationships with NGOs, SHGs, and local recruitment partners — a candidate-sourcing and community-partnership role, not daily fleet operations.",
    responsibilities: [
      "Identify and engage NGOs, women's associations, Self-Help Groups, and community networks",
      "Build partnerships with driving schools, skilling centres, and colleges to source female bike riders and cab drivers",
      "Conduct field visits, outreach activities, and recruitment drives across Hyderabad",
      "Collect interested candidate leads with consent and coordinate screening and onboarding with HR",
      "Maintain a partner database, daily field-visit reports, and lead tracker",
    ],
    requirements: [
      "Graduate with 2–4 years of experience in field recruitment, NGO coordination, or community mobilisation",
      "Existing relationships with Hyderabad women's groups, SHGs, or skilling organisations preferred",
      "Strong interpersonal, networking, and relationship-building skills",
      "Telugu and Hindi communication skills preferred; basic English desirable",
      "Willingness to travel extensively within Andhra Pradesh and Telangana",
    ],
    isNew: true,
  },
  {
    id: "hr-manager-recruitment-employee-engagement",
    title: "HR Manager – Recruitment & Employee Engagement",
    category: "Operations",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "3–5 years",
    description:
      "Lead end-to-end recruitment and HR operations for PinkMiles' women bike riders and cab drivers, supporting onboarding, employee engagement, workforce administration, and compliance.",
    responsibilities: [
      "Lead end-to-end recruitment of women bike riders and cab drivers, including sourcing, interviews, and selection",
      "Develop recruitment plans and coordinate with NGOs, MEPMA, SHGs, driving schools, and staffing partners",
      "Supervise field recruitment activities, candidate follow-ups, and recruitment camps",
      "Manage onboarding, employee documentation, verification, and training coordination",
      "Oversee attendance, payroll inputs, incentive administration, and grievance handling",
    ],
    requirements: [
      "Graduate; MBA/PG in HR preferred",
      "3–5 years of experience in recruitment or HR operations",
      "Experience in bulk hiring, frontline workforce staffing, mobility, or logistics is advantageous",
      "Strong Hyderabad recruitment network; Telugu and Hindi communication, with working English",
      "Comfortable with field visits, hiring targets, and stakeholder coordination",
    ],
    isNew: true,
  },
  {
    id: "sales-representative-magicbees",
    title: "Sales Representative",
    category: "Sales",
    location: "Chennai, Tamil Nadu (field-based, travel across the city)",
    type: "Full-time",
    experience: "3–5 years in field sales, BTL marketing, or on-ground activations",
    description:
      "Be the face on the ground in Chennai for MagicBees Tech World, creating product awareness and bringing in qualified leads through activations across apartment complexes, malls, IT parks, colleges, and transit hubs.",
    responsibilities: [
      "Run stalls, kiosks, and help-desks inside apartment complexes and gated communities",
      "Set up kiosks and promotional booths in malls, markets, and community events",
      "Carry out awareness drives at IT parks, colleges, and high-traffic transit hubs",
      "Generate qualified leads and sign-ups, tracking a database across various methods",
      "Submit daily activity reports covering locations, leads, app installs, and onboardings",
      "Share field feedback on customer questions, objections, and competitor activity",
    ],
    requirements: [
      "Graduate in any discipline, with relevant field experience",
      "3–5 years of experience in field sales, BTL marketing, on-ground activations, or direct sales",
      "Fluent in Tamil; good knowledge of English; Hindi is a plus",
      "Own two-wheeler with a valid driving licence",
      "Willing to work weekends and holidays, when footfall is highest (with weekday offs in return)",
    ],
    isNew: true,
  },
];

export const CAREER_ROLES: CareerRole[] = [...UNSORTED_CAREER_ROLES].sort((a, b) =>
  b.title.localeCompare(a.title)
);

export const CAREER_CATEGORIES = [
  "All",
  "Sales",
  "Operations",
  "Voice/Support",
  "Leadership",
  "Technology",
] as const;

export type NavMenuItem =
  | { type: "link"; label: string; href: string }
  | {
      type: "dropdown";
      label: string;
      href: string;
      items: { label: string; href: string }[];
    };

export const NAV_MENU: NavMenuItem[] = [
  { type: "link", label: "Home", href: "/" },
  { type: "link", label: "About Us", href: "/about" },
  { type: "link", label: "Blogs", href: "/blog" },
  {
    type: "dropdown",
    label: "Services",
    href: "/services",
    items: SERVICE_PILLARS.map((service) => ({
      label: service.name,
      href: `/services/${service.slug}`,
    })),
  },
  {
    type: "dropdown",
    label: "Careers",
    href: "/careers",
    items: [
      ...CAREER_CATEGORIES.filter((category) => category !== "All").map(
        (category) => ({
          label: category,
          href: `/careers?category=${encodeURIComponent(category)}`,
        })
      ),
      { label: "All Openings", href: "/careers" },
    ],
  },
];

/** About page copy, shared by the page and its Markdown version for AI agents. */
export const ABOUT = {
  headline: "A delivery partner that treats your roadmap like our own",
  intro:
    "We're a Hyderabad-based consulting and outsourcing partner built around one idea: businesses need dependable capacity — in technology, people, or growth — that they can plan around, not just capacity they can hire.",
  whoWeAre:
    "PS Collaborations is a knowledge-based IT services and HR consulting company located in Hyderabad, offering a wide array of services and solutions. We're committed to quality service for our clients and to delivering the best solutions in the industry — our knowledge base is an asset to understanding your requirements based on industry specifications.",
  teamInvestment:
    "We hire the best people in the profession and invest in their professional development through education, frequent interaction with our partners, mentorship, and regular travel.",
};

export const VISION_MISSION = [
  "To always be the most preferred vendor for our esteemed clients.",
  "To conduct our business with the highest levels of integrity and professionalism.",
  "To deliver innovative and reliable IT services and HR consulting solutions.",
  "To build long-term relationships with clients through trust and transparency.",
  "To provide quality-driven services that meet client expectations.",
  "To connect the right talent with the right opportunities.",
  "To continuously improve our services through learning and innovation.",
  "To create a professional environment that encourages teamwork, growth, and collaboration.",
];

export const METHODOLOGY = [
  {
    step: "01",
    title: "Discover",
    description:
      "We assess your current processes, systems, and business goals to define scope, priorities, and success criteria before any work begins.",
    icon: Gauge,
  },
  {
    step: "02",
    title: "Design",
    description:
      "We design the right approach for your engagement — a technical architecture, an HR process, a hiring pipeline, or a go-to-market plan — and validate it with your stakeholders.",
    icon: Compass,
  },
  {
    step: "03",
    title: "Deliver",
    description:
      "Our teams execute against agreed milestones with regular quality checks and delivery checkpoints, whatever the engagement — software, staffing, or a campaign.",
    icon: Workflow,
  },
  {
    step: "04",
    title: "Scale",
    description:
      "We hand over, monitor, and extend what we've built — scaling the team, system, or program as your needs grow.",
    icon: Rocket,
  },
];

export const CORE_VALUES = [
  {
    icon: ShieldCheck,
    title: "Accountability",
    description: "We commit to agreed outcomes and own them, not just hours billed.",
  },
  {
    icon: ClipboardCheck,
    title: "Operational Rigor",
    description:
      "Documented, tested, repeatable work — whether that's code, a hiring process, or a content calendar — built to outlast the engagement.",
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

export const STATS = [
  { value: "100+", label: "Projects Completed" },
  { value: "97.9%", label: "Client Satisfaction" },
  { value: "85+", label: "Professional Skills" },
  { value: "4+", label: "Awards Winning" },
];

export const SERVICE_INTEREST_OPTIONS = [
  ...SERVICE_PILLARS.map((service) => ({
    value: service.slug,
    label: service.name,
  })),
  { value: "general-inquiry", label: "General Inquiry" },
] as const;

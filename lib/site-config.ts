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
    href: "https://x.com/pscollaboration",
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
    title: "HRBP",
    photo: "/images/team/hrbp.png",
  },
  { name: "Emanuel K. Shoemaker", title: "Junior Web Developer" },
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
  category: "Sales" | "Operations" | "Voice/Support";
  location: string;
  type: string;
  experience: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
};

export const CAREER_ROLES: CareerRole[] = [
  {
    id: "voice-semi-voice-process",
    title: "Voice and Semi-Voice Process Associate",
    category: "Voice/Support",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "0–2 years",
    description:
      "Handle inbound and outbound voice and semi-voice interactions for client programs, meeting quality and turnaround benchmarks.",
    responsibilities: [
      "Manage inbound/outbound calls and semi-voice (call + data entry) interactions per process guidelines",
      "Log interactions accurately in the client's CRM/ticketing tool",
      "Meet quality, AHT, and resolution benchmarks",
      "Escalate complex cases to the appropriate specialist team",
    ],
    requirements: [
      "Excellent spoken and written English communication",
      "Prior voice or semi-voice process experience preferred",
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
  {
    id: "telecalling-executive",
    title: "Telecalling Executive",
    category: "Voice/Support",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "0–2 years",
    description:
      "Make outbound calls to prospective clients and candidates, qualifying leads and scheduling follow-ups for the sales and counseling teams.",
    responsibilities: [
      "Place outbound calls to leads from provided databases and campaigns",
      "Qualify prospects and capture accurate requirement details",
      "Schedule follow-ups and hand off qualified leads to the right team",
      "Maintain call logs and update CRM records consistently",
    ],
    requirements: [
      "Confident, clear spoken communication in English and Hindi/Telugu",
      "Comfortable with high call volumes and outbound targets",
      "Basic CRM/computer literacy",
      "Prior telecalling or telesales experience preferred",
    ],
  },
  {
    id: "senior-sales-operations-manager",
    title: "Senior Sales Operations Manager",
    category: "Sales",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "6–10 years",
    description:
      "Own sales operations processes, pipeline reporting, and forecasting discipline across the sales organization.",
    responsibilities: [
      "Build and maintain sales pipeline reporting and forecasting models",
      "Define and enforce CRM hygiene and sales process standards",
      "Partner with sales leadership on territory and quota planning",
      "Identify bottlenecks in the sales funnel and drive process fixes",
    ],
    requirements: [
      "Proven experience running sales operations for a mid-to-large sales team",
      "Strong CRM and sales analytics proficiency (Salesforce, HubSpot, or similar)",
      "Excellent stakeholder management and data-driven decision-making",
      "Comfortable presenting findings to senior leadership",
    ],
  },
  {
    id: "global-sales-manager",
    title: "Global Sales Manager / Business Development Manager",
    category: "Sales",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "6–10 years",
    description:
      "Drive new business development and manage key client relationships across international markets.",
    responsibilities: [
      "Identify, pursue, and close new business opportunities across target geographies",
      "Build and manage a pipeline of qualified leads through outbound and partner channels",
      "Own key client relationships from first contact through contract signing",
      "Report on pipeline health and revenue forecasts to leadership",
    ],
    requirements: [
      "Proven track record in B2B business development or international sales",
      "Strong negotiation and relationship-management skills",
      "Comfortable working across time zones with global clients",
      "Experience in IT services, staffing, or BPO sales is a plus",
    ],
  },
  {
    id: "bid-manager",
    title: "Bid Manager",
    category: "Sales",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "4–8 years",
    description:
      "Lead end-to-end bid and proposal management for client RFPs and tenders, from qualification through submission.",
    responsibilities: [
      "Manage the full bid lifecycle — qualification, kickoff, drafting, review, and submission",
      "Coordinate inputs from sales, delivery, finance, and legal teams against bid deadlines",
      "Write and edit compelling, compliant proposal content",
      "Maintain a library of reusable proposal content and win/loss analysis",
    ],
    requirements: [
      "Experience managing bids, proposals, or RFP responses in a services business",
      "Strong project management and cross-functional coordination skills",
      "Excellent business writing and attention to detail",
      "Comfortable working under tight submission deadlines",
    ],
  },
  {
    id: "front-desk-executive",
    title: "Front Desk Executive",
    category: "Operations",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "0–2 years",
    description:
      "Own front-office operations — greeting visitors, managing calls, and coordinating day-to-day administrative support for the Hyderabad office.",
    responsibilities: [
      "Greet and direct visitors, vendors, and candidates professionally",
      "Manage incoming calls and route them to the right team",
      "Maintain front-office records, courier logs, and meeting room schedules",
      "Support basic administrative and office coordination tasks",
    ],
    requirements: [
      "Pleasant, professional communication in English and Telugu/Hindi",
      "Prior front-desk or administrative experience preferred",
      "Strong organizational skills and attention to detail",
      "Comfortable with MS Office / Google Workspace basics",
    ],
  },
  {
    id: "contracts-manager",
    title: "Contracts Manager",
    category: "Operations",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "4–7 years",
    description:
      "Draft, review, and manage client and vendor contracts, ensuring commercial and compliance terms are protected across engagements.",
    responsibilities: [
      "Draft, review, and negotiate client and vendor agreements",
      "Track contract renewals, obligations, and compliance deadlines",
      "Partner with sales and delivery teams on commercial terms",
      "Maintain a centralized contract repository and audit trail",
    ],
    requirements: [
      "Experience managing commercial contracts in a services or staffing business",
      "Strong understanding of contract law fundamentals and risk terms",
      "Excellent drafting, negotiation, and attention-to-detail skills",
      "Comfortable working cross-functionally with sales, finance, and delivery",
    ],
  },
  {
    id: "junior-counselor",
    title: "Junior Counselor",
    category: "Operations",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "0–2 years",
    description:
      "Guide prospective candidates through program and career options, helping them choose the right path with accurate, timely information.",
    responsibilities: [
      "Respond to candidate inquiries via calls, chat, and email",
      "Explain available programs, eligibility, and application steps clearly",
      "Maintain accurate records of candidate interactions and follow-ups",
      "Escalate complex cases to senior counselors",
    ],
    requirements: [
      "Strong verbal and written communication skills",
      "Patient, empathetic approach to candidate queries",
      "Comfortable working with CRM/ticketing tools",
      "Prior counseling, admissions, or customer-facing experience is a plus",
    ],
  },
  {
    id: "overseas-education-counsellor",
    title: "Overseas Education Counsellor (UK & Europe)",
    category: "Operations",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "2–5 years",
    description:
      "Advise students on overseas education pathways to the UK and Europe, guiding them from application through enrollment.",
    responsibilities: [
      "Counsel students on university/course selection for UK and European institutions",
      "Guide applicants through application, documentation, and visa-readiness steps",
      "Maintain up-to-date knowledge of partner institutions and intake deadlines",
      "Track and report conversion across the counseling pipeline",
    ],
    requirements: [
      "Prior experience in overseas education counseling, admissions, or a related field",
      "Working knowledge of UK/European university application processes",
      "Excellent communication and relationship-building skills",
      "Comfortable managing a pipeline of prospective students end-to-end",
    ],
  },
];

export const CAREER_CATEGORIES = [
  "All",
  "Sales",
  "Operations",
  "Voice/Support",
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

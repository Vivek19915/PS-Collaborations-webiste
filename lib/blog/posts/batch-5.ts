import type { BlogPost } from "../types";
import { p, h, l } from "../helpers";

export const BATCH_5: BlogPost[] = [
  {
    slug: "top-tech-skills-employers-want-in-2026",
    title: "Top Tech Skills Employers Want From Freshers in 2026",
    date: "2026-11-28",
    category: "Tech Trends",
    tags: ["Tech Trends", "Freshers", "2026 Goals"],
    excerpt:
      "Beyond the usual aptitude-and-communication checklist, here's what's actually showing up on fresher job descriptions this year — AI literacy, cloud basics, and security awareness.",
    readingTime: "6 min read",
    coverImage: "/images/blog/top-tech-skills-employers-want-in-2026.svg",
    coverImageAlt: "Top tech skills employers want from freshers in 2026",
    content: [
      p(
        "For years, the fresher hiring checklist stayed fairly stable: aptitude, reasoning, communication, and a working knowledge of one programming language. That checklist hasn't gone away, but it's no longer the whole picture. Job descriptions for entry-level roles — even outside dedicated AI or security teams — are increasingly listing skills that didn't show up five years ago."
      ),
      p(
        "This isn't a call to abandon CRT fundamentals. It's about knowing what to add on top of them so you're not caught off guard when a recruiter asks something you've never prepared for."
      ),
      h("The checklist is changing, not disappearing"),
      p(
        "Aptitude, reasoning, and communication still decide who clears the first two rounds at most companies. What's changed is the third and fourth round, where interviewers increasingly probe for basic awareness of how modern tools and threats actually work — even for roles that aren't technical by title."
      ),
      h("1. AI and prompt literacy"),
      p("You don't need to train models to be asked about this. What recruiters actually check for:"),
      l([
        "Knowing the practical difference between AI, machine learning, and generative AI",
        "Having used an AI assistant for real work — drafting, summarizing, debugging — and being able to describe how you verified its output",
        "Basic awareness of where AI tools get things wrong, and why blind trust in their output is a bad habit",
        "A sense of which parts of your target role AI tools are likely to change in the next few years",
      ]),
      h("2. Cloud fundamentals"),
      p("Most companies now run on cloud infrastructure, so even non-infrastructure roles benefit from basic fluency:"),
      l([
        "What a cloud provider actually offers (compute, storage, databases) in plain terms",
        "The difference between on-premise and cloud deployment, and why companies migrate",
        "Basic terms: scaling, uptime, deployment — enough to follow a technical conversation, not lead one",
      ]),
      h("3. Security awareness"),
      p(
        "You don't need a security certification to answer this well. Interviewers are mostly checking for basic hygiene and judgment:"
      ),
      l([
        "Recognizing common risks like phishing, weak passwords, and unsecured public Wi-Fi",
        "Understanding why companies enforce access controls and data handling policies",
        "Being able to explain, in your own words, why a data breach actually costs a company money and trust",
      ]),
      h("4. Data literacy"),
      p("Roles outside data science are increasingly expected to read and reason about data, not just produce it:"),
      l([
        "Reading a chart or dashboard correctly and drawing a sound conclusion from it",
        "Basic spreadsheet skills — pivot tables, filters, simple formulas",
        "Knowing the difference between correlation and causation well enough to not misread a report",
      ]),
      h("5. Core CRT fundamentals still matter most"),
      p(
        "None of the above substitutes for aptitude, reasoning, and communication — those still decide who gets shortlisted in the first place. Think of AI, cloud, and security awareness as the layer that now sits on top of a strong CRT foundation, not a replacement for it."
      ),
      h("How to prioritize your prep time"),
      p(
        "If your placement drive is weeks away, spend most of your remaining time on aptitude, mock interviews, and communication — that's still where most candidates lose points. Spend a smaller, focused block (a weekend is often enough) building basic fluency in the areas above, so you're not blindsided by a question you've genuinely never thought about."
      ),
      p(
        "The goal isn't to become an expert in AI, cloud, or security before your interview. It's to walk in able to hold a sensible, informed conversation about them — which is exactly what most interviewers are actually testing for at the fresher level."
      ),
    ],
  },
  {
    slug: "why-ai-skills-matter-for-campus-placements",
    title: "Why AI Skills Matter for Campus Placements in 2026",
    date: "2026-11-20",
    category: "Tech Trends",
    tags: ["Tech Trends", "AI", "Placements", "2026 Goals"],
    excerpt:
      "Artificial intelligence is reshaping hiring criteria for freshers across every stream — here's what candidates should actually know before their next campus drive.",
    readingTime: "6 min read",
    coverImage: "/images/blog/why-ai-skills-matter-for-campus-placements.svg",
    coverImageAlt: "Why AI skills matter for campus placements",
    content: [
      p(
        "A few years ago, AI awareness mattered mainly for computer science and IT branches. That's no longer true. Companies hiring for operations, sales, finance, and core engineering roles are now asking fresher candidates basic AI-related questions — not because every role needs a data scientist, but because every role is being reshaped by AI tools in some way."
      ),
      h("Why recruiters are asking about AI now"),
      p(
        "Most organizations have already rolled out AI tools internally — for writing, coding assistance, customer support, or data analysis. Recruiters want to know whether a candidate can adapt to tools their team already uses, and whether they understand both the value and the limits of those tools. This shows up as a casual question in an HR round as often as it shows up in a technical one."
      ),
      h("You don't need to be a data scientist to benefit"),
      p(
        "This is the part most students get wrong — they either ignore AI entirely, assuming it's irrelevant to their branch, or they panic and try to learn machine learning from scratch a week before placements. Neither is necessary. What's actually useful is a working, practical understanding."
      ),
      h("Core AI concepts every fresher should know"),
      l([
        "The practical difference between AI, machine learning, and generative AI (and why the terms get used loosely)",
        "What a large language model actually does when you prompt it — predicting likely next words, not reasoning like a human",
        "Common use cases for AI tools in your specific field — not a generic list, but one or two you can speak to confidently",
        "Why AI output needs to be checked, and what kinds of mistakes it tends to make",
        "A basic sense of responsible/ethical AI use — bias, data privacy, and over-reliance",
      ]),
      h("Where AI shows up in placement rounds"),
      l([
        "Group discussion topics built around AI's impact on jobs, education, or a specific industry",
        "HR questions like \"How would you use AI tools in this role?\" or \"What's a limitation of AI you've personally run into?\"",
        "Aptitude or case-study questions that reference an AI-related scenario as context, even when the underlying skill being tested is just logical reasoning",
        "Technical rounds for IT-adjacent roles probing basic familiarity with AI-assisted coding tools",
      ]),
      h("How to build a basic AI foundation quickly"),
      l([
        "Spend a few hours actually using a mainstream AI assistant for real tasks — drafting an email, summarizing an article, debugging a small script — and notice where it helps and where it falls short",
        "Read one or two short, reputable explainers on how AI/ML models are trained, in plain language — you need the concept, not the math",
        "Prepare one specific, well-thought-out example of how AI could help in your target role, rather than a vague, generic answer",
        "Stay aware of how your specific industry is adopting AI — a two-line answer that shows real awareness beats a long, generic one",
      ]),
      h("How this fits into CRT training"),
      p(
        "At PS Collaborations, we've started weaving basic AI-awareness questions into our mock group discussions and HR interview prep, precisely because students were getting asked about it in real drives and weren't ready. It's a small addition on top of the core aptitude and communication training — but it's increasingly the difference between a generic answer and one that stands out."
      ),
      p(
        "AI isn't going to replace the fundamentals that get you through a campus placement — strong aptitude, clear communication, and genuine subject knowledge. But walking in with a sensible, confident point of view on AI is quickly becoming part of what \"job-ready\" means in 2026."
      ),
    ],
  },
  {
    slug: "machine-learning-career-roadmap-for-students",
    title: "Machine Learning Career Roadmap for Engineering Students",
    date: "2026-11-12",
    category: "Tech Trends",
    tags: ["Tech Trends", "Machine Learning", "Engineering Students"],
    excerpt:
      "A realistic, step-by-step path into ML roles for students who want to go beyond the fresher aptitude round and build an actual specialization.",
    readingTime: "7 min read",
    coverImage: "/images/blog/machine-learning-career-roadmap-for-students.svg",
    coverImageAlt: "Machine learning career roadmap for engineering students",
    content: [
      p(
        "Machine learning is one of the most talked-about career paths among engineering students right now — and also one of the most poorly mapped out. Many students jump straight into advanced topics (deep learning, large language models) without the foundation that most entry-level ML-adjacent roles actually test for. This is a more realistic, ordered roadmap."
      ),
      h("Is ML really a \"fresher\" career path?"),
      p(
        "Pure research ML roles are rare for freshers. What's realistic — and genuinely achievable in your final year — are ML-adjacent roles: data analyst, ML intern, junior data engineer, or support roles on an ML/MLOps team. These roles value a solid foundation and a couple of well-built projects far more than exposure to the newest model architecture."
      ),
      h("The foundation you actually need"),
      l([
        "Python — comfortable enough to write and debug scripts without constant lookup",
        "Basic statistics and probability — distributions, mean/variance, correlation, hypothesis testing at a conceptual level",
        "Enough linear algebra to understand what a vector, matrix, and dot product represent (not to derive proofs)",
        "SQL — most real ML work starts with pulling and cleaning data from a database",
      ]),
      h("Core ML skills, in order"),
      l([
        "Data handling with pandas — cleaning, merging, and exploring real datasets",
        "Classical ML algorithms — linear/logistic regression, decision trees, k-means — and when each one is actually appropriate",
        "Evaluation metrics — accuracy, precision/recall, confusion matrices, and why accuracy alone is often misleading",
        "Basic neural networks — enough to understand what deep learning adds on top of classical methods",
        "Deploying a model — wrapping a trained model in a simple API so it can actually be used by something else",
      ]),
      h("Projects that actually impress recruiters"),
      p(
        "A list of completed online courses on a resume rarely moves the needle. What does:"
      ),
      l([
        "One real, end-to-end project on a genuine dataset — not a cleaned-up textbook example — including the messy data-cleaning part",
        "At least one project that's actually deployed or demoable, even if it's a simple web app, not just a notebook",
        "Clear documentation on GitHub explaining what the project does, what you tried, and what didn't work — recruiters read this more than the code itself",
      ]),
      h("Where ML-adjacent fresher roles actually sit"),
      l([
        "Data analyst — heavy on SQL, dashboards, and basic statistics; a strong entry point",
        "ML intern — assisting with data prep, feature engineering, and model evaluation under a senior engineer",
        "Junior data engineer — building and maintaining the pipelines that feed ML models, often without touching the models directly",
        "MLOps support — helping deploy, monitor, and maintain models already in production",
      ]),
      h("A realistic six-month roadmap"),
      l([
        "Months 1–2: Python fluency, SQL basics, statistics refresher",
        "Months 2–3: pandas and data visualization, working through one messy real-world dataset end to end",
        "Months 3–4: classical ML algorithms and evaluation metrics, applied to that same dataset",
        "Month 5: one complete project, built and documented from scratch, ideally deployed as a simple demo",
        "Month 6: resume and GitHub polish, mock technical interviews focused on explaining your project clearly",
      ]),
      h("Pair your specialization with placement fundamentals"),
      p(
        "A strong ML foundation doesn't excuse weak aptitude or poor communication — most companies still screen on those first. Treat ML as a specialization layered on top of solid CRT fundamentals, not a replacement for them. The students who do best combine both: they clear the aptitude and HR rounds comfortably, and then stand out in the technical round because they can talk fluently and specifically about a project they actually built."
      ),
    ],
  },
  {
    slug: "cybersecurity-careers-for-freshers-why-demand-is-rising",
    title: "Cybersecurity Careers for Freshers: Why Hiring Demand Is Rising Fast",
    date: "2026-11-05",
    category: "Tech Trends",
    tags: ["Tech Trends", "Cybersecurity", "Freshers"],
    excerpt:
      "Security roles are no longer a niche specialization — more companies are hiring entry-level analysts straight out of campus. Here's what's driving it and how to get in.",
    readingTime: "6 min read",
    coverImage: "/images/blog/cybersecurity-careers-for-freshers-why-demand-is-rising.svg",
    coverImageAlt: "Cybersecurity careers for freshers: why demand is rising",
    content: [
      p(
        "Cybersecurity used to be treated as a specialization reserved for experienced engineers. That's changing quickly. As attacks grow more frequent and compliance requirements tighten across industries, companies are building out entry-level security teams rather than waiting to hire only senior talent — which opens a real, achievable path for freshers willing to build the right foundation."
      ),
      h("Why companies are hiring more entry-level security talent"),
      l([
        "A steady rise in phishing, ransomware, and data-breach incidents across every industry, not just IT",
        "Stricter data-protection regulations that require dedicated compliance and monitoring staff",
        "A shortage of experienced security professionals, pushing companies to hire freshers and train them internally",
        "Growing recognition that basic security monitoring (tier-1 SOC work) doesn't require years of experience — it requires good process discipline and a willingness to learn",
      ]),
      h("Common entry points for freshers"),
      l([
        "SOC (Security Operations Center) analyst — monitoring alerts, triaging incidents, escalating genuine threats",
        "Security analyst intern — supporting vulnerability scans, patch tracking, and basic reporting",
        "GRC (Governance, Risk & Compliance) analyst — helping track policy compliance and audit readiness, less hands-on-keyboard, more process and documentation",
        "QA/security testing support — assisting with basic security testing on applications before release",
      ]),
      h("Skills that matter most at the fresher level"),
      l([
        "Networking fundamentals — how data actually moves across a network, common ports and protocols",
        "Operating system basics — particularly Linux, since most server and security tooling runs on it",
        "Basic scripting — Python or Bash, enough to automate a repetitive check, not to build tools from scratch",
        "Understanding of common attack types — phishing, malware, SQL injection, DDoS — at a conceptual level",
        "Familiarity with one recognized entry-level certification path, such as CompTIA Security+, even if you haven't completed it yet",
      ]),
      h("What interviewers actually ask freshers"),
      l([
        "\"Walk me through what happens when you type a URL into a browser\" — testing basic networking understanding",
        "\"What would you do if you noticed unusual login activity on an account?\" — testing process thinking, not deep expertise",
        "\"What's the difference between a vulnerability and a threat?\" — testing whether terminology is actually understood, not memorized",
        "Scenario-based questions about how you'd respond to a hypothetical incident, with no single \"correct\" answer expected",
      ]),
      h("Building a portfolio without a job"),
      p("You don't need work experience to show genuine interest and capability. What stands out instead:"),
      l([
        "Participating in beginner-friendly CTF (Capture The Flag) challenges — plenty run specifically for students",
        "Setting up a small home lab — even a couple of virtual machines — to practice basic network and system concepts hands-on",
        "Working through a recognized certification's study material, even before sitting the exam, and being able to discuss what you learned",
        "Documenting what you've learned in a simple written log or blog — it shows initiative and gives you something concrete to discuss in an interview",
      ]),
      h("How this fits into placement prep"),
      p(
        "Security roles still screen on the same fundamentals as every other fresher role — aptitude, communication, and composure under questioning. The difference is what gets layered on top: a genuine, demonstrable curiosity about how systems get attacked and defended. That's a gap most candidates haven't filled yet, which makes it one of the more reliable ways to stand out in a crowded applicant pool."
      ),
    ],
  },
];

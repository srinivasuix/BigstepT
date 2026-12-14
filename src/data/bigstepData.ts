export type CaseCategory = 'all' | 'agents' | 'data' | 'platform';

export interface PracticeItem {
  title: string;
  subtitle: string;
}

export interface PracticeColumn {
  id: string;
  number: string;
  tag: string;
  title: string;
  tags: string[];
  ctaLabel: string;
  items: PracticeItem[];
  overview: string;
  outcomes: string[];
  typicalTimeline: string;
  previewImage: string;
}

export interface CaseStudy {
  id: string;
  number: string;
  category: Exclude<CaseCategory, 'all'>;
  regionLabel: string;
  metricValue: string;
  metricLabel: string;
  title: string;
  summary: string;
  previewFile: string;
  previewStatus: string;
  previewDiscipline: string;
  previewType: 'lease' | 'cad' | 'proptech' | 'campaign' | 'approval' | 'audience';
  previewImage: string;
  clientContext: string;
  challenge: string;
  solution: string;
  stack: string[];
  impactPoints: string[];
}

export interface SprintPackage {
  id: string;
  number: string;
  badge: string;
  title: string;
  subtitle: string;
  price: string;
  duration: string;
  summary: string;
  ctaLabel: string;
  featured: boolean;
  deliverables: string[];
  weeklyPlan: { week: string; focus: string }[];
  idealFor: string;
}

export interface GuideArticle {
  id: string;
  categoryLabel: string;
  title: string;
  summary: string;
  meta: string;
  image?: string;
  imageAlt?: string;
  layout: 'featured' | 'thumbnail' | 'compact';
  sections: { heading: string; body: string }[];
  keyTakeaways: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface LeaderProfile {
  name: string;
  role: string;
  location: string;
  tenure: string;
  bio: string;
}

export interface QuoteItem {
  quotePrefix: string;
  quoteHighlight: string;
  role: string;
  industry: string;
}

export interface StudioGalleryItem {
  id: string;
  src: string;
  alt: string;
  studio: string;
  caption: string;
  objectPosition?: string;
}

export const HERO_ROTATING_WORDS = ['AI tools', 'software', 'cloud apps', 'AI agents', 'platforms'];

export const TELEMETRY_STATS = [
  { index: '01. Track Record', num: 18, suffix: '+', label: 'Years of experience' },
  { index: '02. Engineering', num: 180, suffix: '+', label: 'Full-time engineers' },
  { index: '03. Shipped', num: 700, suffix: '+', label: 'Products shipped' },
  { index: '04. Retention', num: 95, suffix: '%', label: 'Client retention' },
];

export const WHAT_WE_BUILD_PHRASES = [
  'Custom AI Agents',
  'RAG Knowledge Hubs',
  'Eval & Safety Harnesses',
  'Private VPC Clouds',
  'Enterprise SaaS Platforms',
  'Mobile Applications',
  'Dedicated Pods',
];

export const PROCESS_TIMELINE = [
  {
    step: '01',
    title: 'Discover',
    description: 'Map goals, workflows, and the highest-impact engineering lever.',
  },
  {
    step: '02',
    title: 'Design',
    description: 'Architecture, UX, and eval baselines scoped clearly upfront.',
  },
  {
    step: '03',
    title: 'Code',
    description: 'Senior builders join your Slack and ship in Week 1.',
  },
  {
    step: '04',
    title: 'Scale',
    description: 'Private VPC controls, latency tuning, and CI regression gates.',
  },
  {
    step: '05',
    title: 'Ship',
    description: 'Weekly live demos and 100% repo ownership with zero lock-in.',
  },
];

export const PRACTICE_COLUMNS: PracticeColumn[] = [
  {
    id: 'build',
    number: '01',
    tag: 'Build',
    title: 'Custom AI Tools & Agents',
    tags: ['Agentic Workflows', 'AI Evals', 'Domain Copilots'],
    ctaLabel: 'Explore AI Tools',
    typicalTimeline: '3–6 weeks to first production release',
    previewImage: '/src/assets/images/practice_ai_tools_real_1797236290025.jpg',
    overview:
      'We design and ship dependable AI workflows, internal copilots, and multi-step agents wired into your existing databases and business rules.',
    outcomes: [
      'Automated eval suites measuring groundedness and accuracy on real customer prompts',
      'Deterministic guardrails with human-in-the-loop review queues where judgment matters',
      'Clean APIs and React interfaces ready for everyday operations teams',
    ],
    items: [
      {
        title: 'Agentic Workflows & Automation',
        subtitle: 'Multi-step AI agents & task automation',
      },
      {
        title: 'AI Evals & Guardrails',
        subtitle: 'Accuracy testing, safety & hallucination checks',
      },
      {
        title: 'Domain AI Products',
        subtitle: 'Custom copilots & internal AI tools',
      },
    ],
  },
  {
    id: 'run',
    number: '02',
    tag: 'Run',
    title: 'Cloud & AI Infrastructure',
    tags: ['Private VPC', 'LLMOps', 'Governed RAG'],
    ctaLabel: 'Explore Cloud & Infra',
    typicalTimeline: '2–4 weeks for VPC & LLMOps hardening',
    previewImage: '/src/assets/images/practice_cloud_infra_real_1797236290881.jpg',
    overview:
      'Deploy models and retrieval pipelines inside your own AWS, GCP, or Azure VPC with full cost telemetry, caching, and zero third-party data retention.',
    outcomes: [
      'Private VPC network isolation, IAM policies, and SOC2-ready audit logging',
      'Semantic caching and smart model tiering that cut token bills by 40–65%',
      'Governed RAG pipelines honoring document-level permissions across SharePoint, Drive, and SQL',
    ],
    items: [
      {
        title: 'Private Cloud & VPC Setup',
        subtitle: 'Secure deployment on AWS, GCP & hybrid',
      },
      {
        title: 'LLMOps & Cost Optimization',
        subtitle: 'Latency tuning, caching & token control',
      },
      {
        title: 'Enterprise Data & Search',
        subtitle: 'RAG pipelines & governed knowledge access',
      },
    ],
  },
  {
    id: 'core',
    number: '03',
    tag: 'Core',
    title: 'Web, Mobile & AI-Native SDLC',
    tags: ['Full-Stack Web', 'Mobile Apps', 'Automated QA'],
    ctaLabel: 'Explore Software',
    typicalTimeline: 'Weekly production demos from Week 1',
    previewImage: '/src/assets/images/practice_web_mobile_real_1797236289372.jpg',
    overview:
      'Production-grade web platforms, native/cross-platform mobile apps, and modern APIs engineered by senior full-stack builders.',
    outcomes: [
      'Type-safe TypeScript, React, Next.js, Node, and Python architectures built to scale',
      'Automated end-to-end test harnesses running on every pull request',
      'Accessible, fast UX systems designed around actual daily operator workflows',
    ],
    items: [
      {
        title: 'Custom Web & Mobile Apps',
        subtitle: 'Production-grade full-stack engineering',
      },
      {
        title: 'AI-Accelerated Delivery',
        subtitle: 'Faster release cycles with automated QA',
      },
      {
        title: 'Product & UX Engineering',
        subtitle: 'Clear, responsive interfaces built to ship',
      },
    ],
  },
  {
    id: 'scale',
    number: '04',
    tag: 'Scale',
    title: 'Dedicated Pods & Enablement',
    tags: ['Full-Time Pods', 'Team Training', 'AI Governance'],
    ctaLabel: 'Explore Teams & Advisory',
    typicalTimeline: 'Senior pod onboarded in 5 business days',
    previewImage: '/src/assets/images/practice_dedicated_pods_1797236173061.jpg',
    overview:
      'Full-time BigStep engineers embedded directly into your Slack, Linear, and GitHub—zero contractors, plus structured enablement for your internal team.',
    outcomes: [
      '100% full-time staff across Gurugram, Bengaluru, and Austin with real-time timezone overlap',
      'Hands-on workshops and pairing to upskill internal engineers on AI evals and cloud safety',
      'Clear handover playbooks, runbooks, and architecture documentation from day one',
    ],
    items: [
      {
        title: 'Full-Time Engineering Pods',
        subtitle: 'Senior engineers & FDEs embedded with you',
      },
      {
        title: 'Team Enablement & Training',
        subtitle: 'Upskilling internal devs on AI & cloud',
      },
      {
        title: 'AI Governance & Advisory',
        subtitle: 'Architecture reviews, security & roadmap',
      },
    ],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'lease-hub',
    number: '01',
    category: 'data',
    regionLabel: 'Real Estate · USA',
    metricValue: '80%',
    metricLabel: 'Less manual data entry',
    title: 'Automated Lease & Document Hub',
    summary: 'Pulls structured data from property leases and syncs connected systems automatically.',
    previewFile: 'Lease_Q4_Portfolio.pdf',
    previewStatus: 'Extracted',
    previewDiscipline: 'Document AI',
    previewType: 'lease',
    previewImage: '/src/assets/images/case_lease_real_1797236290972.jpg',
    clientContext: 'US Commercial Real Estate Operator managing 14,000+ active tenant leases',
    challenge:
      'Operations analysts spent 25+ hours per week manually keying clauses, escalation schedules, and renewal dates from 90-page scanned PDF leases into ERP software.',
    solution:
      'Built a multi-stage document extraction pipeline with layout-aware OCR, confidence scoring, and a side-by-side verification workbench synced directly to Yardi and Salesforce.',
    stack: ['Python', 'Document Vision AI', 'PostgreSQL', 'React', 'AWS VPC'],
    impactPoints: [
      '80% reduction in manual lease abstraction hours within 60 days of launch',
      '99.2% field-level extraction accuracy validated against golden audit sets',
      'Full page-and-coordinate citation links for every extracted financial term',
    ],
  },
  {
    id: 'jsw-buildassist',
    number: '02',
    category: 'data',
    regionLabel: 'Construction · India',
    metricValue: '3x',
    metricLabel: 'Faster project estimates',
    title: 'JSW BuildAssist',
    summary: 'Turns homeowner floor plans into instant material lists and location-specific cost quotes.',
    previewFile: 'Floorplan_CAD_02',
    previewStatus: 'Quoted',
    previewDiscipline: 'Vision + RAG',
    previewType: 'cad',
    previewImage: '/src/assets/images/case_jsw_real_1797236378209.jpg',
    clientContext: 'JSW Group — Homebuilding & Construction Materials Division',
    challenge:
      'Homeowners and dealers waited days for engineers to manually calculate cement, steel, and finishing material quantities from architectural floor plan PDFs and sketches.',
    solution:
      'Engineered a vision-plus-RAG estimation engine that parses room dimensions from uploaded drawings, maps regional dealer pricing, and outputs itemized Bills of Quantities in seconds.',
    stack: ['Vision AI', 'RAG Pipeline', 'Node.js', 'TypeScript', 'GCP'],
    impactPoints: [
      '3x faster turnaround from floor plan upload to dealer-ready quote',
      'Real-time regional SKU and pricing lookup across 18+ state markets',
      'Seamless dealer handoff workflow built directly into customer journey',
    ],
  },
  {
    id: 'vts-rise',
    number: '03',
    category: 'platform',
    regionLabel: 'PropTech · USA',
    metricValue: '92%',
    metricLabel: 'Daily tenant adoption',
    title: 'VTS Rise Tenant Platform',
    summary: 'Connects building access, tenant operations, and workplace experiences in one platform.',
    previewFile: '300M+ Sq. Ft. Live',
    previewStatus: 'Active',
    previewDiscipline: 'Enterprise App',
    previewType: 'proptech',
    previewImage: '/src/assets/images/case_vts_rise_1797234824332.jpg',
    clientContext: 'VTS Rise — Commercial Property & Tenant Experience Platform (300M+ Sq. Ft.)',
    challenge:
      'Enterprise landlords needed a unified, ultra-reliable mobile and web platform connecting turnstile access control, visitor management, work orders, and building amenities.',
    solution:
      'Embedded dedicated BigStep full-stack and mobile engineering pods working alongside VTS product leads to scale microservices, mobile access credentials, and property admin tools.',
    stack: ['React', 'React Native', 'Node.js', 'AWS', 'Microservices'],
    impactPoints: [
      '92% daily active tenant adoption across flagship Class-A office towers',
      'Scaled reliably across 300M+ sq. ft. of commercial real estate portfolios',
      'Multi-year engineering partnership with 99.98% platform availability',
    ],
  },
  {
    id: 'wondragents',
    number: '04',
    category: 'agents',
    regionLabel: 'Marketing · India',
    metricValue: '5x',
    metricLabel: 'Faster campaign setup',
    title: 'WondrAgents Campaign Hub',
    summary: 'Automates creator discovery, multi-agent matching, and WhatsApp campaign workflows.',
    previewFile: 'Creator Match Sync',
    previewStatus: 'WhatsApp',
    previewDiscipline: '7-Agent LangGraph',
    previewType: 'campaign',
    previewImage: '/src/assets/images/case_wondragents_real_1797236379157.jpg',
    clientContext: 'High-volume Creator & Influencer Marketing Platform',
    challenge:
      'Campaign managers manually filtered thousands of creator profiles, drafted briefs, and chased deliverables over fragmented WhatsApp threads.',
    solution:
      'Orchestrated a 7-agent LangGraph workflow that ranks creators by historical engagement fit, generates personalized briefs, and automates two-way WhatsApp status updates.',
    stack: ['LangGraph', '7-Agent System', 'WhatsApp Business API', 'FastAPI', 'Next.js'],
    impactPoints: [
      '5x faster campaign setup from brief intake to shortlisted creators',
      'Automated WhatsApp negotiation and deliverable reminders with audit trails',
      'Built-in eval harness monitoring brand-safety alignment before outreach',
    ],
  },
  {
    id: 'agency-workflow',
    number: '05',
    category: 'agents',
    regionLabel: 'Advertising · India',
    metricValue: '65%',
    metricLabel: 'Less manual review time',
    title: 'Agency Workflow Automation',
    summary: 'Replaces rigid rule-based spreadsheets with AI agents that handle subjective campaign approvals.',
    previewFile: 'Approval Queue',
    previewStatus: 'Approved',
    previewDiscipline: 'Agentic Ops',
    previewType: 'approval',
    previewImage: '/src/assets/images/case_agency_real_1797236380314.jpg',
    clientContext: 'Enterprise Media & Advertising Operations Team',
    challenge:
      'Media planners spent hours cross-checking creative assets, brand guidelines, and regional compliance rules across brittle macro spreadsheets.',
    solution:
      'Deployed specialized agentic ops reviewers that evaluate creative briefs against policy playbooks, flag edge-case risks with explanations, and route clean approvals automatically.',
    stack: ['Agentic Ops', 'Anthropic Claude', 'TypeScript', 'PostgreSQL', 'Private Cloud'],
    impactPoints: [
      '65% reduction in manual campaign review and QA cycle time',
      'Explainable approval scorecards showing exact policy checks passed or flagged',
      'Zero missed compliance exceptions across 4,000+ monthly campaign assets',
    ],
  },
  {
    id: 'smart-ad-targeting',
    number: '06',
    category: 'agents',
    regionLabel: 'AdTech · New Zealand',
    metricValue: '< 2 sec',
    metricLabel: 'Live ad targeting',
    title: 'Smart Ad Targeting Assistant',
    summary: 'Combines a 5-step LangGraph pipeline with conversational AI to launch real-time audiences.',
    previewFile: 'Audience Builder',
    previewStatus: 'Live',
    previewDiscipline: '5-Step LangGraph',
    previewType: 'audience',
    previewImage: '/src/assets/images/case_targeting_real_1797236381142.jpg',
    clientContext: 'Programmatic AdTech Platform serving ANZ publishers and brands',
    challenge:
      'Media buyers struggled with complex taxonomy trees and boolean segment builders, slowing down campaign launches and reducing platform self-serve conversion.',
    solution:
      'Built a 5-step conversational LangGraph pipeline translating natural language campaign goals into validated, high-precision audience segments in under two seconds.',
    stack: ['LangGraph', 'Semantic Vector Search', 'React', 'Python', 'GCP'],
    impactPoints: [
      'Sub-2-second translation from natural-language prompt to live audience segment',
      'Automated taxonomy validation preventing zero-reach or mis-scoped segments',
      '38% lift in self-serve campaign launches among mid-market advertisers',
    ],
  },
];

export const SPRINT_PACKAGES: SprintPackage[] = [
  {
    id: 'free-session',
    number: '01',
    badge: 'Diagnostic',
    title: 'Free Reliability & Roadmap Session',
    subtitle: '60-Min Diagnostic & Action Plan',
    price: 'Free',
    duration: '60 minutes',
    summary: 'Leave with a scored gap check and 3 clear engineering next steps in writing.',
    ctaLabel: 'Book Free Call',
    featured: true,
    idealFor: 'CTOs, VPs of Engineering, and Founders evaluating an AI feature, rebuild, or scale bottleneck.',
    deliverables: [
      'Live architecture & workflow review with a Principal Architect',
      'Scored AI & software reliability gap assessment',
      'Written 3-step technical roadmap with realistic timeline and cost ranges',
    ],
    weeklyPlan: [
      { week: 'Pre-Call', focus: 'Optional async review of your brief or existing architecture diagram' },
      { week: '60 Min', focus: 'Interactive technical diagnosis—zero sales pitch or slide decks' },
      { week: 'Same Day', focus: 'Written summary with 3 concrete, actionable next steps' },
    ],
  },
  {
    id: 'health-audit',
    number: '02',
    badge: 'Audit',
    title: 'AI Reliability & Health Audit',
    subtitle: 'Speed, Evals, Cost & Accuracy',
    price: '$18K–$30K',
    duration: '2 weeks',
    summary: 'Audit live AI/app bottlenecks, accuracy gaps, and cloud spend with a prioritized fix plan.',
    ctaLabel: 'See Deliverables',
    featured: false,
    idealFor: 'Teams with an existing AI prototype or production app experiencing hallucinations, latency spikes, or runaway token bills.',
    deliverables: [
      'End-to-end latency, prompt, retrieval, and token cost telemetry audit',
      'Baseline accuracy & hallucination eval dataset (100+ real edge cases)',
      'Cloud security & VPC posture review across AWS, GCP, or Azure',
      'Prioritized 30/60/90-day engineering remediation blueprint',
    ],
    weeklyPlan: [
      { week: 'Week 1', focus: 'Codebase & prompt instrumentation, log profiling, and failure mode taxonomy' },
      { week: 'Week 2', focus: 'Automated eval baseline run, cost-optimization benchmarks, and executive readout' },
    ],
  },
  {
    id: 'agent-sprint',
    number: '03',
    badge: 'Fixed Sprint',
    title: 'AI Feature or Agent Sprint',
    subtitle: 'Production Build & Evals',
    price: '$20K–$35K',
    duration: '3 weeks',
    summary: 'Ship one tested AI feature or workflow into staging/production with eval baselines.',
    ctaLabel: 'See Deliverables',
    featured: false,
    idealFor: 'Product leaders who want a real, production-hardened AI feature or workflow shipped rapidly without long retainers.',
    deliverables: [
      'Production-ready AI feature, agent workflow, or RAG pipeline in your own repo',
      'Clean frontend UI/UX integrated into your existing web or internal app',
      'Automated eval & guardrail test suite blocking regressions on every PR',
      '100% source code ownership, documentation, and team walkthrough',
    ],
    weeklyPlan: [
      { week: 'Week 1', focus: 'Architecture setup inside your cloud, data connectors, and core pipeline prototype' },
      { week: 'Week 2', focus: 'UI integration, guardrails, edge-case tuning, and live mid-sprint demo' },
      { week: 'Week 3', focus: 'Automated eval pass, load testing, staging/prod launch, and full handover' },
    ],
  },
  {
    id: 'eval-cloud-security',
    number: '04',
    badge: 'Enterprise',
    title: 'Eval Harness & Cloud Security',
    subtitle: 'Reliability & Private Deployment',
    price: '$35K–$55K',
    duration: '4 weeks',
    summary: 'Put automated AI evals in CI and deploy with private cloud controls and full repo ownership.',
    ctaLabel: 'See Deliverables',
    featured: false,
    idealFor: 'Regulated enterprises and scaling SaaS teams requiring SOC2-aligned private cloud deployment and continuous CI evaluation.',
    deliverables: [
      'Private VPC deployment with zero external model data retention agreements',
      'CI/CD automated LLM eval harness integrated into GitHub Actions / GitLab',
      'Role-based document access controls, PII redaction, and audit logging',
      '24/7 latency, drift, and token-spend observability dashboards',
    ],
    weeklyPlan: [
      { week: 'Week 1', focus: 'Private VPC networking, IAM least-privilege setup, and model gateway deployment' },
      { week: 'Week 2', focus: 'Golden dataset curation and automated CI eval harness integration' },
      { week: 'Week 3', focus: 'PII guardrails, permission-aware RAG enforcement, and fallback routing' },
      { week: 'Week 4', focus: 'Pen-test remediation, alerting dashboards, and internal SRE/engineering training' },
    ],
  },
];

export const INDUSTRIES_LIST = [
  { num: '01', name: 'Commercial Real Estate', isCta: false },
  { num: '02', name: 'PropTech & Smart Buildings', isCta: false },
  { num: '03', name: 'Construction & Materials', isCta: false },
  { num: '04', name: 'AdTech & Media Ops', isCta: false },
  { num: '05', name: 'Fintech & Banking', isCta: false },
  { num: '06', name: 'Enterprise SaaS Platforms', isCta: false },
  { num: '07', name: 'Creator & Commerce Hubs', isCta: false },
  { num: '08', name: 'Your industry? Let’s talk →', isCta: true },
];

export const CLIENT_QUOTES: QuoteItem[] = [
  {
    quotePrefix: 'BigStep didn’t just hand us prototypes — ',
    quoteHighlight: 'they shipped tested AI workflows directly inside our own AWS VPC.',
    role: 'VP of Operations',
    industry: 'US Commercial Real Estate · 80% less manual entry',
  },
  {
    quotePrefix: 'Enterprise quality with startup speed is not a slogan with BigStep — ',
    quoteHighlight: 'it’s how their 180+ builders ship every single week.',
    role: 'Head of Engineering',
    industry: 'PropTech Platform · 300M+ Sq. Ft. Live',
  },
  {
    quotePrefix: 'Turning floor plans into accurate dealer quotes went from days to seconds — ',
    quoteHighlight: 'with zero compromise on regional pricing rules.',
    role: 'Digital Product Lead',
    industry: 'JSW BuildAssist · 3x faster estimates',
  },
  {
    quotePrefix: 'Having senior full-time engineers embedded directly in our Slack ',
    quoteHighlight: 'cut our campaign launch cycle by five times.',
    role: 'Director of Product',
    industry: 'Marketing Automation · 5x faster setup',
  },
];

export const LEADERS: LeaderProfile[] = [
  {
    name: 'Anshul Jain',
    role: 'Co-Founder & Chief Executive Officer',
    location: 'Gurugram · Austin',
    tenure: '18+ yrs at BigStep',
    bio: 'Leads engineering culture and enterprise delivery across 700+ shipped products with a focus on long-term client retention.',
  },
  {
    name: 'Raghavendra Kulkarni',
    role: 'VP of AI Systems & Applied Architecture',
    location: 'Bengaluru',
    tenure: '11 yrs in ML & Distributed Systems',
    bio: 'Architects production RAG pipelines, multi-agent LangGraph systems, and deterministic evaluation harnesses for enterprise clients.',
  },
  {
    name: 'Elena Vance',
    role: 'Head of North America Delivery',
    location: 'Austin, TX',
    tenure: '14 yrs in SaaS Product Engineering',
    bio: 'Partners directly with US product and CTO leaders to embed senior engineering pods with real-time overlap.',
  },
];

export const TECH_STACK_CARDS = [
  {
    kicker: 'Leading AI Models',
    description: 'We choose the best AI model for your budget and task—never locking you into one provider.',
    capabilities: [
      { name: 'Anthropic Claude', role: 'Complex reasoning & compliance' },
      { name: 'OpenAI', role: 'Structured tool calling & synthesis' },
      { name: 'Google Gemini', role: 'Multimodal & long-context retrieval' },
      { name: 'Custom AI Workflows', role: 'Multi-model routing & fallbacks' },
    ],
  },
  {
    kicker: 'Your Private Cloud',
    description: 'Everything runs inside your own company cloud account so your data stays private and secure.',
    capabilities: [
      { name: 'Amazon AWS', role: 'Bedrock, ECS & isolated VPCs' },
      { name: 'Google Cloud', role: 'Vertex AI, Cloud Run & BigQuery' },
      { name: 'Microsoft Azure', role: 'Azure OpenAI & Entra ID auth' },
      { name: 'Private Cloud Setup', role: 'Zero third-party data retention' },
    ],
  },
  {
    kicker: 'Data & Accuracy Checks',
    description: 'Connects safely to your company files and tools with 24/7 speed and accuracy monitoring.',
    capabilities: [
      { name: 'Company File Search', role: 'ACL-enforced RAG pipelines' },
      { name: 'Accuracy Guardrails', role: 'Automated CI eval regression gates' },
      { name: 'Slack & Email Sync', role: 'Human-in-the-loop approvals' },
      { name: '24/7 Speed Monitoring', role: 'Latency, drift & token alerts' },
    ],
  },
];

export const GUIDE_ARTICLES: GuideArticle[] = [
  {
    id: 'stop-ai-mistakes',
    categoryLabel: 'AI Strategy · 6 min read',
    title: 'How to stop AI tools from making costly mistakes in front of customers',
    summary:
      'Simple safety checks and testing habits that turn rough AI prototypes into reliable business tools your team can trust.',
    meta: '6 min read · AI Reliability Team',
    image: '/src/assets/images/insight_laptop_analytics_1796316366377.jpg',
    imageAlt: 'Minimalist editorial photo of a dark laptop displaying a clean analytics dashboard on a dark desk',
    layout: 'featured',
    sections: [
      {
        heading: '1. Treat Prompts Like Production Code, Not Magic Text',
        body: 'Most AI prototypes break in production because teams ship prompts after testing five happy-path examples manually. Whenever a model or retrieval index changes, subtle regressions slip straight to customers. Versioning prompts alongside deterministic unit and eval suites eliminates guesswork.',
      },
      {
        heading: '2. Build a 100-Case Golden Eval Set Before Launch',
        body: 'Pull real edge cases from support tickets, messy PDFs, and ambiguous user queries. Run automated checks for groundedness, schema adherence, and policy refusal on every pull request before merging.',
      },
      {
        heading: '3. Add Confidence Thresholds & Human Escalation',
        body: 'High-stakes workflows should never guess silently. When retrieval similarity or verifier confidence drops below threshold, route the action to a clean one-click human review queue.',
      },
    ],
    keyTakeaways: [
      'Separate generation models from lightweight independent verification checks.',
      'Gate every CI deployment on regression scores against real customer edge cases.',
      'Enforce strict JSON schemas and source citations on every customer-facing answer.',
    ],
  },
  {
    id: 'company-data-private',
    categoryLabel: 'Security & Cloud',
    title: 'Keeping your company data private when using AI—without slowing down',
    summary:
      'How to wire leading foundation models inside your own AWS, GCP, or Azure VPC with document-level permissions intact.',
    meta: '5 min read · Security Team',
    image: '/src/assets/images/insight_office_corridor_1796316367682.jpg',
    imageAlt: 'Dark-mode modern cloud and server operations corridor',
    layout: 'thumbnail',
    sections: [
      {
        heading: 'Zero Data Retention Endpoints Inside Your VPC',
        body: 'Enterprise teams do not need to self-host fragile open-weights clusters on day one to stay private. Managed endpoints inside AWS Bedrock, Google Vertex AI, and Azure OpenAI keep inference traffic isolated inside your cloud boundary with zero model training on your inputs.',
      },
      {
        heading: 'Permission-Aware Retrieval (ACLs)',
        body: 'A common RAG security mistake is indexing an entire Google Drive or SharePoint into a shared vector store. Always carry source ACL metadata into vector queries so employees only retrieve documents they already have permission to read.',
      },
    ],
    keyTakeaways: [
      'Deploy inference gateways inside your own AWS, GCP, or Azure account.',
      'Redact PII before telemetry logging and preserve source document ACLs.',
    ],
  },
  {
    id: 'teams-vs-freelancers',
    categoryLabel: 'Team & Budget',
    title: 'Dedicated product teams vs. freelancers: What actually ships faster?',
    summary:
      'Real delivery data from 40+ business software launches—comparing timelines, quality, and total cost.',
    meta: '4 min read · Delivery Insights',
    layout: 'compact',
    sections: [
      {
        heading: 'The Hidden Coordination Tax of Fragmented Contractors',
        body: 'Hiring separate freelance backend, frontend, and AI contractors looks cheaper on paper, but founders end up acting as the glue—translating requirements, debugging handoff gaps, and chasing timezone mismatches.',
      },
      {
        heading: 'Why Pre-Aligned Full-Time Pods Outperform',
        body: 'A dedicated BigStep pod has already shipped dozens of systems together. Shared standards, automated QA pipelines, and an average 4.2-year team tenure mean working code ships in week one instead of month two.',
      },
    ],
    keyTakeaways: [
      'Single-roof product, AI, and QA ownership cuts coordination delays by half.',
      'Full repository and cloud account ownership protects you from single-contractor turnover.',
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-speed',
    question: 'How fast will we see real progress?',
    answer:
      'Within 5 business days of kickoff, our senior engineers join your workspace and deliver your first working features directly inside your own company accounts.',
  },
  {
    id: 'faq-ownership',
    question: 'Who owns the software, AI models, and code we pay for?',
    answer:
      'You retain 100% ownership of all source code, custom AI setups, and cloud accounts from day one—with zero vendor lock-in.',
  },
  {
    id: 'faq-privacy',
    question: 'Can everything run privately inside our own cloud account?',
    answer:
      'Yes. Everything runs inside your own AWS, Google Cloud, or Microsoft Azure account so your company data stays private and secure.',
  },
  {
    id: 'faq-accuracy',
    question: 'How do you stop AI tools from making mistakes?',
    answer:
      'We build automated accuracy checks, strict safety guardrails, and human review steps into every workflow before launch.',
  },
  {
    id: 'faq-after-launch',
    question: 'What happens after our first project launches?',
    answer:
      'We hand over full documentation and train your team—or continue supporting and expanding your software with a dedicated team.',
  },
];

export const BOOKING_DAYS = [
  { label: 'Thu', date: '03', value: 'Thu, Dec 3' },
  { label: 'Fri', date: '04', value: 'Fri, Dec 4' },
  { label: 'Mon', date: '07', value: 'Mon, Dec 7' },
  { label: 'Tue', date: '08', value: 'Tue, Dec 8' },
];

export const BOOKING_TIMES = ['09:30 AM', '11:00 AM', '01:30 PM', '03:00 PM'];

export const STUDIO_GALLERY_ITEMS: StudioGalleryItem[] = [
  {
    id: 'outdoor-all-hands',
    src: '/assets/aistudio/image_0797fb37.png',
    alt: 'BigStep engineering team gathered outdoors in studio polos and caps during company retreat',
    studio: 'BigStep Culture',
    caption: 'Distributed Engineering All-Hands',
    objectPosition: 'center 35%',
  },
  {
    id: 'studio-festive-group',
    src: '/assets/aistudio/image_f4ccf0a3.png',
    alt: 'BigStep engineering studio team celebrating festive day together inside the office',
    studio: 'Gurugram Studio',
    caption: 'Festive Office Gathering',
    objectPosition: 'center 30%',
  },
  {
    id: 'annual-summit-hall',
    src: '/assets/aistudio/image_efaaeb6d.png',
    alt: 'BigStep team gathered inside hotel conference hall during annual engineering summit',
    studio: 'Annual Summit',
    caption: 'Cross-Studio Engineering Townhall',
    objectPosition: 'center 30%',
  },
  {
    id: 'team-offsite-dinner',
    src: '/assets/aistudio/image_279b74cf.png',
    alt: 'BigStep engineers smiling together during an evening team offsite outing',
    studio: 'Offsites & Adventures',
    caption: 'Team Dinner & Outing',
    objectPosition: 'center 30%',
  },
  {
    id: 'heritage-retreat',
    src: '/assets/aistudio/image_c4f21607.png',
    alt: 'Full BigStep team cheering together at heritage courtyard during annual offsite',
    studio: 'Annual Offsite',
    caption: '180+ Full-Time Builders Together',
    objectPosition: 'center 35%',
  },
  {
    id: 'diwali-gift-celebration',
    src: '/assets/aistudio/image_9f750fbe.png',
    alt: 'BigStep engineers exchanging festive Diwali gifts inside the studio',
    studio: 'Festivals & Culture',
    caption: 'Studio Diwali Celebrations',
    objectPosition: 'center 25%',
  },
  {
    id: 'diwali-office-games',
    src: '/assets/aistudio/image_a9bdd39c.png',
    alt: 'Team members laughing together during festive office games at the BigStep studio',
    studio: 'Studio Moments',
    caption: 'Team Games & Celebrations',
    objectPosition: 'center 22%',
  },
];



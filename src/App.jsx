import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  Sparkles,
  ChevronDown,
  ChevronRight,
  ArrowRight,
  ArrowUpRight,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Send,
  Play,
  Pause,
  CheckCircle2,
  ShieldCheck,
  Lock,
  KeyRound,
  Trash2,
  Eye,
  EyeOff,
  FileText,
  FileSearch,
  MessageSquare,
  BarChart3,
  ListChecks,
  FileSignature,
  Brain,
  Clock,
  Layers,
  AlertCircle,
  Zap,
  Scale,
  TrendingUp,
  Building2,
  GraduationCap,
  Database,
  Globe,
  Calendar,
  Mail,
  Webhook,
  Menu,
  X,
  RotateCcw,
  Radio,
  Check,
  UserCheck,
  Sliders,
  Activity,
  Cpu,
  Search,
  Command,
  Copy,
  Terminal,
  Users,
  Briefcase,
  Code2,
  LayoutGrid,
  List,
  HelpCircle,
  Filter,
  Sun,
  Moon,
  ArrowUp,
  Bot,
  MapPin,
  Award,
  Compass,
  Headphones,
  Heart,
} from 'lucide-react';

// ============================================================================
// DESIGN TOKENS & BRAND ARCHITECTURE (OBSIDIAN BLACK + NEON VOLT + CHARCOAL)
// ============================================================================

const PALETTE = {
  black: '#090909',
  surface: '#111112',
  elevated: '#161618',
  charcoal: '#242424',
  volt: '#DFFF00',
  voltLightText: '#4A6100',
  white: '#FFFFFF',
};

const WORKSPACES = [
  { id: 'overview', label: 'Platform Overview', icon: Globe, desc: 'Flagship showcase & interactive labs' },
  { id: 'command', label: 'Enterprise Command', icon: LayoutGrid, desc: 'Live multi-role ATS & pipeline cockpit' },
  { id: 'studio', label: 'AI Interview Studio', icon: Radio, desc: 'Full-screen voice & text interview engine' },
  { id: 'developers', label: 'API & Governance', icon: Code2, desc: 'Live webhooks, SDKs & RBAC security' },
  { id: 'company', label: 'Company', icon: Building2, desc: 'Mission, team, global hubs & open roles' },
];

const TRUST_HIGHLIGHTS = [
  { icon: Sparkles, label: 'AI-powered recruitment' },
  { icon: FileSearch, label: 'Automated candidate screening' },
  { icon: Radio, label: 'Real-time AI interviews' },
  { icon: Scale, label: 'Structured candidate evaluation' },
  { icon: Layers, label: 'End-to-end hiring workflows' },
];

const HIRING_PROBLEMS = [
  {
    num: '01',
    icon: Clock,
    title: 'Hundreds of resumes, limited time.',
    desc: 'Talent teams lose hours manually sifting through unstructured CVs while strong candidates wait days for a response.',
    tag: 'Screening Bottleneck',
  },
  {
    num: '02',
    icon: MessageSquare,
    title: 'Repetitive interviews and manual screening.',
    desc: 'Recruiters and engineers repeat identical introductory calls week after week instead of focusing on high-signal final decisions.',
    tag: 'Manual Overhead',
  },
  {
    num: '03',
    icon: AlertCircle,
    title: 'Inconsistent candidate evaluation.',
    desc: 'Fragmented notes and uncalibrated scorecards make it difficult to compare applicants objectively against job criteria.',
    tag: 'Evaluation Drift',
  },
];

const JOURNEY_STAGES = [
  {
    step: '01',
    title: 'Application Management',
    desc: 'Collect applications and organise candidate profiles.',
    icon: FileText,
    badge: 'Intake Engine',
    previewTitle: 'Unified Candidate Profiles',
    previewMeta: 'Requisition: Senior Full-Stack Engineer · Active Intake',
    rows: [
      { k: 'Profile Normalisation', v: 'Resume, portfolio & role metadata structured cleanly', tag: 'Organised' },
      { k: 'Multi-Channel Capture', v: 'Career portal, job boards & referral links unified', tag: 'Synced' },
      { k: 'Workflow Assignment', v: 'Automatically routed to predefined role rubric', tag: 'Ready' },
    ],
    footerNote: 'Centralises every applicant profile into one clean workspace before screening begins.',
  },
  {
    step: '02',
    title: 'AI Resume Screening',
    desc: 'Parse resumes, extract skills and compare candidates against job requirements.',
    icon: FileSearch,
    badge: 'Skill Parser',
    previewTitle: 'Requirement Alignment View',
    previewMeta: 'Comparing verified resume evidence against role criteria',
    rows: [
      { k: 'Core Skill Extraction', v: 'TypeScript, React, API Design & Cloud Reliability', tag: 'Matched' },
      { k: 'Context Mapping', v: 'Project ownership aligned to senior-level scope', tag: 'Aligned' },
      { k: 'Interview Probes Queued', v: 'Flagged architecture trade-offs to explore live', tag: 'Prepared' },
    ],
    footerNote: 'Goes beyond brittle keyword counts by mapping real project experience to role competencies.',
  },
  {
    step: '03',
    title: 'AI Interviews',
    desc: 'Conduct conversational interviews with dynamic follow-up questions.',
    icon: Mic,
    badge: 'Live Voice & Text',
    previewTitle: 'Adaptive Conversational Round',
    previewMeta: 'Resume-aware technical & behavioural interview in progress',
    rows: [
      { k: 'Opening Context', v: '“Walk through the data pipeline refactor on your resume.”', tag: 'Asked' },
      { k: 'Dynamic Follow-Up', v: '“How did you protect throughput during peak retries?”', tag: 'Adaptive' },
      { k: 'Natural Pacing', v: 'Voice-enabled turn-taking with live transcript logging', tag: 'Live' },
    ],
    footerNote: 'Listens to every response and asks thoughtful, role-specific follow-up questions in real time.',
  },
  {
    step: '04',
    title: 'Intelligent Evaluation',
    desc: 'Generate structured assessments based on predefined job-related criteria.',
    icon: BarChart3,
    badge: 'Rubric Scoring',
    previewTitle: 'Evidence-Linked Assessment Report',
    previewMeta: 'Structured competency breakdown ready for human reviewers',
    rows: [
      { k: 'Technical Reasoning', v: 'Clear explanation of state isolation & caching strategy', tag: 'Strong' },
      { k: 'Communication Clarity', v: 'Concise structure with direct trade-off framing', tag: 'Strong' },
      { k: 'Transcript Citations', v: 'Timestamped candidate excerpts linked to each criterion', tag: 'Verified' },
    ],
    footerNote: 'Every observation is traceable directly back to the interview transcript so teams can verify reasoning.',
  },
  {
    step: '05',
    title: 'Candidate Shortlisting',
    desc: 'Rank and shortlist candidates using transparent evaluation criteria.',
    icon: ListChecks,
    badge: 'Calibration View',
    previewTitle: 'Transparent Shortlist Matrix',
    previewMeta: 'Consistent role rubric across every applicant',
    rows: [
      { k: 'Criteria Transparency', v: 'Weighted by predefined technical & behavioural skills', tag: 'Visible' },
      { k: 'Blind Review Support', v: 'Optional identifier masking for objective comparison', tag: 'Available' },
      { k: 'Hiring Manager Gate', v: 'Explicit human approval required before advancement', tag: 'Enforced' },
    ],
    footerNote: 'Empowers hiring teams to compare top profiles consistently—never through an opaque black box.',
  },
  {
    step: '06',
    title: 'Offer & Hiring Workflow',
    desc: 'Support final selection, offer generation and recruitment coordination.',
    icon: FileSignature,
    badge: 'Closing Stage',
    previewTitle: 'Selection & Offer Coordination',
    previewMeta: 'Coordinating final panel sign-off and offer delivery',
    rows: [
      { k: 'Panel Sign-Off', v: 'Structured reviewer notes consolidated for approval', tag: 'Approved' },
      { k: 'Offer Package', v: 'Role terms, start timeline & document draft prepared', tag: 'Generated' },
      { k: 'Candidate Communication', v: 'Clear status updates from final round to acceptance', tag: 'Coordinated' },
    ],
    footerNote: 'Keeps recruiters, hiring managers, and candidates moving smoothly all the way to a signed offer.',
  },
];

// ============================================================================
// SCALED DATA: REQUISITIONS, MULTI-CANDIDATE PIPELINE, RESUME SAMPLES & APIs
// ============================================================================

const REQUISITIONS = [
  {
    id: 'req-fe',
    title: 'Senior Frontend Engineer',
    department: 'Product Engineering',
    location: 'Remote / Hybrid',
    rubricCriteria: ['React & Architecture', 'Performance Profiling', 'TypeScript & APIs', 'Communication', 'Ownership'],
  },
  {
    id: 'req-be',
    title: 'Staff Backend Systems Engineer',
    department: 'Core Infrastructure',
    location: 'Bengaluru / Remote',
    rubricCriteria: ['Distributed Systems', 'Database Internals', 'Reliability & SLOs', 'Communication', 'Mentorship'],
  },
  {
    id: 'req-po',
    title: 'Product Operations Lead',
    department: 'Strategy & Operations',
    location: 'Global Remote',
    rubricCriteria: ['Cross-Functional Alignment', 'Process Architecture', 'Analytics Rigour', 'Executive Clarity', 'Execution'],
  },
];

const INITIAL_CANDIDATES = [
  {
    id: 'CND-401',
    reqId: 'req-fe',
    realName: 'Elena Vance',
    maskedName: 'Candidate #A-401',
    headline: 'Staff UI Engineer · 7 yrs · React, TypeScript, WebGL',
    stage: 'Shortlisted',
    humanApproved: true,
    resumeSignal: 'Led real-time telemetry workspace migration; reduced frame drops under high-frequency updates.',
    commSignal: 'Structured, concise answers with explicit architectural trade-offs.',
    competencies: [
      { label: 'Technical Depth', value: 93 },
      { label: 'Problem Solving', value: 91 },
      { label: 'Communication', value: 94 },
      { label: 'Role Fit', value: 92 },
      { label: 'Collaboration', value: 89 },
    ],
    transcriptExcerpts: [
      {
        q: 'How did you isolate rendering bottlenecks in the real-time telemetry workspace?',
        a: 'I profiled React commit trees, moved stream telemetry out of global context into atomic selectors, and virtualized the grid.',
        tag: 'Technical Depth',
      },
      {
        q: 'How do you prevent performance regressions across a 20-engineer frontend org?',
        a: 'Automated bundle budgets in CI plus flamegraph smoke tests on critical interaction paths.',
        tag: 'Ownership',
      },
    ],
    offerDraft: {
      compensation: 'Competitive Senior Band + Equity',
      startWindow: '30 Days Notice Aligned',
      panelNotes: 'Approved for Final Architecture & Leadership Chat',
    },
  },
  {
    id: 'CND-408',
    reqId: 'req-fe',
    realName: 'Marcus Chen',
    maskedName: 'Candidate #B-408',
    headline: 'Senior Frontend Engineer · 6 yrs · Design Systems & Next.js',
    stage: 'AI Interviewed',
    humanApproved: false,
    resumeSignal: 'Architected multi-brand component library serving 14 product squads with strict accessibility standards.',
    commSignal: 'Calm, collaborative framing; strong empathy for design and product workflows.',
    competencies: [
      { label: 'Technical Depth', value: 87 },
      { label: 'Problem Solving', value: 90 },
      { label: 'Communication', value: 91 },
      { label: 'Role Fit', value: 88 },
      { label: 'Collaboration', value: 95 },
    ],
    transcriptExcerpts: [
      {
        q: 'How did you handle breaking changes across 14 adopting product teams?',
        a: 'Provided automated codemods, versioned deprecation warnings, and ran weekly migration office hours.',
        tag: 'Collaboration',
      },
    ],
    offerDraft: {
      compensation: 'Senior Band · Pending Final Panel',
      startWindow: 'Flexible',
      panelNotes: 'Recommended for deep-dive on high-frequency client state',
    },
  },
  {
    id: 'CND-415',
    reqId: 'req-fe',
    realName: 'Priya Nair',
    maskedName: 'Candidate #C-415',
    headline: 'Frontend Architect · 8 yrs · Performance, State Machines',
    stage: 'Screened',
    humanApproved: false,
    resumeSignal: 'Built offline-first collaboration canvas using CRDTs and TypeScript workers.',
    commSignal: 'Awaiting live AI conversational interview.',
    competencies: [
      { label: 'Technical Depth', value: 91 },
      { label: 'Problem Solving', value: 88 },
      { label: 'Communication', value: 84 },
      { label: 'Role Fit', value: 90 },
      { label: 'Collaboration', value: 86 },
    ],
    transcriptExcerpts: [
      {
        q: 'Resume Probe Queued',
        a: 'Explore CRDT conflict resolution strategy and memory footprint in browser workers.',
        tag: 'Queued Probe',
      },
    ],
    offerDraft: {
      compensation: 'Pending Interview Stage',
      startWindow: 'TBD',
      panelNotes: 'Ready for automated AI interview invite',
    },
  },
  {
    id: 'CND-502',
    reqId: 'req-be',
    realName: 'Arjun Mehta',
    maskedName: 'Candidate #D-502',
    headline: 'Principal Backend Engineer · 9 yrs · Go, PostgreSQL, Kafka',
    stage: 'Shortlisted',
    humanApproved: true,
    resumeSignal: 'Designed multi-region webhook ingestion pipelines processing burst traffic with strict idempotency.',
    commSignal: 'Deep failure-mode awareness; communicates complex concurrency trade-offs cleanly.',
    competencies: [
      { label: 'Technical Depth', value: 95 },
      { label: 'Problem Solving', value: 94 },
      { label: 'Communication', value: 90 },
      { label: 'Role Fit', value: 93 },
      { label: 'Collaboration', value: 89 },
    ],
    transcriptExcerpts: [
      {
        q: 'How do you protect ingress availability when downstream workers stall?',
        a: 'Decouple HTTP acknowledgement via durable partitioned queues, apply adaptive backpressure, and isolate poison pills to DLQs.',
        tag: 'Distributed Systems',
      },
    ],
    offerDraft: {
      compensation: 'Staff Infrastructure Band',
      startWindow: 'Immediate / 30 Days',
      panelNotes: 'Strong yes from structured rubric review; ready for VP Eng sign-off',
    },
  },
  {
    id: 'CND-509',
    reqId: 'req-be',
    realName: 'Sofia Alverez',
    maskedName: 'Candidate #E-509',
    headline: 'Senior Distributed Systems Engineer · 6 yrs · Rust, Postgres',
    stage: 'AI Interviewed',
    humanApproved: false,
    resumeSignal: 'Built zero-downtime schema migration tooling and multi-tenant isolation layers.',
    commSignal: 'Methodical, security-conscious responses backed by production incidents.',
    competencies: [
      { label: 'Technical Depth', value: 90 },
      { label: 'Problem Solving', value: 89 },
      { label: 'Communication', value: 87 },
      { label: 'Role Fit', value: 91 },
      { label: 'Collaboration', value: 88 },
    ],
    transcriptExcerpts: [
      {
        q: 'Walk through how you enforce strict tenant isolation at the query layer.',
        a: 'Row-level security policies paired with connection-scoped tenant context tokens and automated cross-tenant integration tests.',
        tag: 'Security & Isolation',
      },
    ],
    offerDraft: {
      compensation: 'Senior Systems Band',
      startWindow: '45 Days',
      panelNotes: 'Awaiting Hiring Manager rubric sign-off',
    },
  },
  {
    id: 'CND-601',
    reqId: 'req-po',
    realName: 'Hannah Brooks',
    maskedName: 'Candidate #F-601',
    headline: 'Product Operations Lead · 7 yrs · SaaS GTM & Telemetry',
    stage: 'Offer Stage',
    humanApproved: true,
    resumeSignal: 'Standardised launch readiness playbooks and executive KPI cadence across 4 enterprise product lines.',
    commSignal: 'Executive clarity; consistently connects operational workflows to customer outcomes.',
    competencies: [
      { label: 'Technical Depth', value: 85 },
      { label: 'Problem Solving', value: 92 },
      { label: 'Communication', value: 96 },
      { label: 'Role Fit', value: 94 },
      { label: 'Collaboration', value: 95 },
    ],
    transcriptExcerpts: [
      {
        q: 'How did you align engineering and GTM when launch scope collided with a hard date?',
        a: 'Anchored both teams on customer impact metrics, shipped core value in phase one, and published transparent phase-two commitments.',
        tag: 'Executive Alignment',
      },
    ],
    offerDraft: {
      compensation: 'Lead Operations Band + Performance Bonus',
      startWindow: 'Confirmed Next Month',
      panelNotes: 'Panel Approved · Offer Document Draft Ready',
    },
  },
];

const PIPELINE_STAGES = ['Screened', 'AI Interviewed', 'Shortlisted', 'Offer Stage'];

const INTERVIEW_ROLES = {
  frontend: {
    id: 'frontend',
    label: 'Frontend Engineer',
    style: 'Technical · Resume-Aware',
    resumeNote: 'Resume excerpt: Architected a real-time analytics workspace in React & TypeScript.',
    questions: [
      'I reviewed your resume and noticed you built a real-time analytics workspace in React. When rapid telemetry updates began slowing down interactions, how did you isolate bottlenecks and keep the interface responsive?',
      'Following up on that architecture: how would you design automated performance guardrails in CI so future pull requests don’t quietly reintroduce rendering regressions?',
      'Finally, tell me about a time a design or product requirement conflicted with frontend performance constraints—how did you navigate that trade-off with stakeholders?',
    ],
    sampleAnswers: [
      'I profiled commit times in React DevTools, moved high-frequency stream updates out of global context into scoped stores, virtualized large data grids, and throttled visual recalculations with requestAnimationFrame so user typing stayed instant.',
      'I add Lighthouse and bundle-size budgets directly into pull request checks, track interaction-to-next-paint telemetry in staging, and pair automated benchmarks with lightweight architecture review templates.',
      'I prototyped two interactive options with realistic dataset sizes, showed the product manager the concrete latency difference, and we agreed on progressive loading that preserved both visual richness and instant responsiveness.',
    ],
  },
  backend: {
    id: 'backend',
    label: 'Backend Systems',
    style: 'Architecture · Follow-Up Probe',
    resumeNote: 'Resume excerpt: Built high-throughput webhook ingestion pipelines on PostgreSQL & queues.',
    questions: [
      'Your resume highlights designing webhook ingestion pipelines. If an external provider retries duplicate payloads during a sudden traffic burst, how would you design idempotent processing without losing observability?',
      'Good framing. If downstream consumers stall while retries keep arriving, how do you prevent queue backpressure from degrading ingress availability?',
      'How do you structure database migrations and tenant isolation guarantees when multiple enterprise customers share the same cluster?',
    ],
    sampleAnswers: [
      'I generate deterministic idempotency keys at ingress backed by a unique constraint store, decouple webhook acknowledgement from background workers using a durable queue, and route repeated failures to a monitored dead-letter queue.',
      'I isolate ingress behind strict timeouts and bounded buffers, scale consumer groups independently, shed non-critical work gracefully, and alert on queue lag SLOs before saturation hits.',
      'I use expand-and-contract migrations without table locks, enforce row-level security scoped by tenant claims, and validate isolation boundaries in automated integration suites.',
    ],
  },
  behavioural: {
    id: 'behavioural',
    label: 'Product & Leadership',
    style: 'Behavioural · Stakeholder Alignment',
    resumeNote: 'Resume excerpt: Led cross-functional releases across design, product, and engineering.',
    questions: [
      'Walk me through a launch where engineering and business stakeholders disagreed sharply on scope right before a deadline. How did you structure the trade-off conversation and drive alignment?',
      'When a senior stakeholder still pushed back on the phased scope, how did you secure lasting buy-in without eroding team trust?',
      'Looking back on that release, what operational ritual or communication cadence did you introduce so future launches ran smoother?',
    ],
    sampleAnswers: [
      'I aligned everyone around explicit customer impact criteria, laid out the reliability risk of rushing non-critical edge cases, proposed a phased release shipping core value on time, and documented clear follow-up milestones.',
      'I shared customer telemetry showing which capabilities drove immediate adoption, committed to a concrete date for phase two, and gave leadership a weekly checkpoint so visibility stayed high.',
      'We instituted a lightweight pre-launch readiness review two weeks prior to code freeze with shared risk owners across product, engineering, and customer success.',
    ],
  },
};

const INTERVIEW_STYLES = [
  { id: 'balanced', label: 'Balanced Evaluator' },
  { id: 'technical', label: 'Deep Technical Probe' },
  { id: 'coach', label: 'Candidate Practice Coach' },
];

const SAMPLE_RESUMES = {
  frontend: `ALEX RIVERA — Senior Frontend Engineer
Summary: 6+ years building high-frequency React, TypeScript, and Canvas data applications.
Experience:
• Architected a real-time analytics workspace in React & TypeScript serving enterprise ops teams.
• Migrated monolithic context state to fine-grained atomic stores, eliminating UI jank under live telemetry streams.
• Built accessible design system primitives with automated CI visual & bundle-size regression checks.
Skills: React, TypeScript, Tailwind CSS, Canvas/WebGL, GraphQL, Performance Profiling, Accessibility, Testing.`,
  backend: `DEVIKA SHARMA — Staff Backend Systems Engineer
Summary: 8+ years designing resilient APIs, event-driven ingestion pipelines, and multi-tenant PostgreSQL architectures.
Experience:
• Designed idempotent webhook ingestion service using Go, Kafka, and PostgreSQL with dead-letter observability.
• Led zero-downtime schema migration framework and strict tenant-level row security policies.
• Defined SLO alerting and load-shedding strategies across distributed microservices.
Skills: Go, Node.js, PostgreSQL, Kafka, Redis, Distributed Systems, Idempotency, REST/Webhooks, Observability.`,
  product: `JORDAN LEE — Product Operations & Program Lead
Summary: 7 years scaling cross-functional release workflows across engineering, design, and enterprise GTM teams.
Experience:
• Established structured launch readiness playbooks across 4 B2B SaaS product lines.
• Partnered with engineering leaders to align roadmap trade-offs against customer impact metrics.
• Built executive analytics dashboards for pipeline visibility and customer onboarding velocity.
Skills: Cross-Functional Alignment, Stakeholder Management, Analytics, Workflow Automation, Enterprise SaaS, Launch Readiness.`,
};

const ENTERPRISE_VALUES = [
  {
    icon: Zap,
    title: 'Less Manual Work',
    desc: 'Automate repetitive recruitment tasks—from initial resume parsing and triage to structured first-round screening.',
  },
  {
    icon: TrendingUp,
    title: 'Faster Hiring',
    desc: 'Streamline candidate movement through hiring stages so qualified applicants advance without calendar bottlenecks.',
  },
  {
    icon: Scale,
    title: 'Consistent Evaluation',
    desc: 'Use structured, job-relevant assessment criteria across every candidate so teams evaluate with clarity and fairness.',
  },
  {
    icon: Layers,
    title: 'Scalable Recruitment',
    desc: 'Manage growing application volumes across roles and departments without multiplying manual HR workload.',
  },
];

const ECOSYSTEM_INTEGRATIONS = [
  {
    icon: Database,
    title: 'HRMS & ATS Systems',
    desc: 'Keep job requisitions, applicant records, stage transitions, and structured interview reports synchronised with your system of record.',
    tag: 'Core Sync',
  },
  {
    icon: Globe,
    title: 'Job Portals',
    desc: 'Capture incoming applications from external job boards straight into organised, searchable candidate profiles.',
    tag: 'Inbound Intake',
  },
  {
    icon: Calendar,
    title: 'Calendar & Scheduling Tools',
    desc: 'Coordinate hiring panel rounds and follow-up discussions smoothly once AI screening rounds are reviewed.',
    tag: 'Scheduling',
  },
  {
    icon: Mail,
    title: 'Email & Communication Platforms',
    desc: 'Keep candidates informed at every step and notify hiring teams when structured evaluation briefs are ready.',
    tag: 'Notifications',
  },
  {
    icon: Webhook,
    title: 'APIs & Webhooks',
    desc: 'Connect custom internal recruitment tools using clean REST APIs and real-time webhook event streams.',
    tag: 'Developer API',
  },
];

const SECURITY_PILLARS = [
  {
    icon: Lock,
    title: 'Secure candidate data handling',
    desc: 'Candidate profiles, transcripts, and evaluation artifacts are protected with encryption and strict tenant isolation.',
  },
  {
    icon: KeyRound,
    title: 'Role-based access controls',
    desc: 'Workspace permissions ensure recruiters, hiring managers, and admins only access requisitions assigned to them.',
  },
  {
    icon: Trash2,
    title: 'Data retention and deletion policies',
    desc: 'Configurable retention windows and verified deletion controls keep your organisation in charge of candidate records.',
  },
  {
    icon: Eye,
    title: 'Transparent AI evaluation',
    desc: 'Every assessment links directly to predefined job criteria and transcript evidence rather than opaque scoring.',
  },
  {
    icon: UserCheck,
    title: 'Human oversight in hiring decisions',
    desc: 'AI accelerates structure and clarity while employers retain full authority over shortlisting and hiring outcomes.',
  },
];

const WEBHOOK_EVENTS = {
  'interview.completed': {
    label: 'interview.completed',
    desc: 'Triggered when an AI voice/text interview finishes and the structured rubric report is ready for human review.',
    payload: {
      event: 'interview.completed',
      timestamp: '2026-12-05T10:42:18Z',
      requisition_id: 'req-fe',
      candidate_id: 'CND-401',
      rubric_alignment: 'Strong',
      transcript_citations: 4,
      human_review_required: true,
      report_url: 'https://app.syncruit.ai/reports/CND-401',
    },
  },
  'resume.screened': {
    label: 'resume.screened',
    desc: 'Emitted when an incoming application is parsed against predefined job criteria with queued interview probes.',
    payload: {
      event: 'resume.screened',
      timestamp: '2026-12-05T10:39:04Z',
      requisition_id: 'req-be',
      candidate_id: 'CND-509',
      extracted_skills: ['PostgreSQL', 'Rust', 'Tenant Isolation'],
      queued_probes: 2,
      status: 'ready_for_interview',
    },
  },
  'candidate.shortlisted': {
    label: 'candidate.shortlisted',
    desc: 'Fired only after an authorised hiring manager approves advancing a candidate from structured evaluation.',
    payload: {
      event: 'candidate.shortlisted',
      timestamp: '2026-12-05T10:44:02Z',
      requisition_id: 'req-fe',
      candidate_id: 'CND-401',
      approved_by_role: 'hiring_manager',
      blind_review_mode: true,
      next_stage: 'panel_scheduling',
    },
  },
  'offer.generated': {
    label: 'offer.generated',
    desc: 'Notifies downstream HRMS and scheduling platforms when final panel approval produces an offer draft.',
    payload: {
      event: 'offer.generated',
      timestamp: '2026-12-05T10:45:11Z',
      requisition_id: 'req-po',
      candidate_id: 'CND-601',
      approval_chain: 'verified',
      document_status: 'draft_ready',
    },
  },
};

const RBAC_ROLES = [
  {
    role: 'Organisation Admin',
    permissions: {
      manageRubrics: true,
      viewTranscripts: true,
      blindModeOverride: true,
      approveShortlist: true,
      apiKeysAndRetention: true,
    },
  },
  {
    role: 'Talent Recruiter',
    permissions: {
      manageRubrics: true,
      viewTranscripts: true,
      blindModeOverride: false,
      approveShortlist: true,
      apiKeysAndRetention: false,
    },
  },
  {
    role: 'Hiring Manager',
    permissions: {
      manageRubrics: true,
      viewTranscripts: true,
      blindModeOverride: false,
      approveShortlist: true,
      apiKeysAndRetention: false,
    },
  },
  {
    role: 'Panel Interviewer',
    permissions: {
      manageRubrics: false,
      viewTranscripts: true,
      blindModeOverride: false,
      approveShortlist: false,
      apiKeysAndRetention: false,
    },
  },
];

const FAQ_ITEMS = [
  {
    q: 'Does SyncRuit make automated hiring or rejection decisions without human input?',
    a: 'No. SyncRuit is engineered strictly around human-in-the-loop governance. Our AI parses resumes, conducts structured interviews, and links transcript evidence to your role rubric, while recruiters and hiring managers always review insights and control advancement.',
  },
  {
    q: 'How does resume-aware interviewing differ from static video questionnaires?',
    a: 'Static questionnaires ask every applicant the exact same generic prompts. SyncRuit reads the candidate’s resume alongside the job rubric, opens with questions tailored to their actual projects, and asks real-time follow-up questions based on what they say.',
  },
  {
    q: 'Can SyncRuit integrate with our existing ATS, calendars, and internal workflows?',
    a: 'Yes. SyncRuit offers clean REST APIs, real-time signed webhooks, and connectors designed to sync requisitions, structured evaluation reports, and scheduling milestones cleanly with your existing HRMS/ATS stack.',
  },
  {
    q: 'How do candidates use SyncRuit for interview preparation?',
    a: 'Candidates can switch into Practice Coach mode inside our AI Interview Studio to rehearse technical or behavioural rounds by voice or text and receive constructive, criterion-aligned coaching feedback.',
  },
];

// ============================================================================
// COMPANY PAGE DATA (MISSION, PRINCIPLES, MILESTONES, TEAM, HUBS & CAREERS)
// ============================================================================

const COMPANY_PRINCIPLES = [
  {
    icon: UserCheck,
    title: 'Human Authority Always',
    desc: 'We design AI to structure evidence and eliminate repetitive drudgery—never to replace human judgment or create opaque black-box rejections.',
  },
  {
    icon: Scale,
    title: 'Structured Fairness',
    desc: 'Every candidate deserves consistent, job-relevant questions and rubric-backed evaluation rather than ad-hoc gut feel.',
  },
  {
    icon: Lock,
    title: 'Privacy by Architecture',
    desc: 'Tenant isolation, blind-review masking, and configurable retention policies are foundational engineering primitives, not afterthoughts.',
  },
  {
    icon: Heart,
    title: 'Candidate Respect',
    desc: 'Faster feedback loops, clear communication, and accessible practice tools turn recruitment into a respectful two-way experience.',
  },
];

const COMPANY_MILESTONES = [
  {
    year: '2024',
    title: 'Founded in Bengaluru',
    desc: 'Started by recruitment engineers and applied-speech researchers determined to fix slow, unstructured first-round technical screening.',
  },
  {
    year: '2025',
    title: 'Resume-Aware Voice Engine & Rubric Graph',
    desc: 'Launched real-time conversational voice interviews linked directly to timestamped transcript citations and Blind Review controls.',
  },
  {
    year: '2026',
    title: 'SyncRuit Enterprise Suite & Global Hubs',
    desc: 'Expanded into a unified multi-workspace recruitment platform with ATS Command, open Webhooks/SDKs, and candidate practice coaching.',
  },
];

const COMPANY_LEADERSHIP = [
  {
    initials: 'AK',
    name: 'Ananya Kulkarni',
    role: 'Co-Founder & Chief Executive Officer',
    bio: 'Former VP of Talent Engineering. Focused on responsible enterprise hiring infrastructure and human-reviewed AI workflows.',
  },
  {
    initials: 'RV',
    name: 'Rohan Verma',
    role: 'Co-Founder & Chief Technology Officer',
    bio: 'Led conversational speech and low-latency distributed systems teams. Architects SyncRuit’s real-time voice and rubric engine.',
  },
  {
    initials: 'ML',
    name: 'Maya Lin',
    role: 'Head of Applied AI & Fairness',
    bio: 'Specialises in explainable evaluation models, structured rubric calibration, and bias-mitigation safeguards.',
  },
  {
    initials: 'DS',
    name: 'Daniel Sterling',
    role: 'VP of Enterprise Solutions',
    bio: 'Partners with global HR and engineering leaders to connect SyncRuit cleanly into complex HRMS, ATS, and governance ecosystems.',
  },
];

const COMPANY_HUBS = [
  {
    city: 'Bengaluru',
    region: 'India · Global HQ',
    focus: 'Core AI, Voice Engine & Platform Engineering',
    address: 'Indiranagar 100ft Road, Bengaluru, KA',
  },
  {
    city: 'London',
    region: 'United Kingdom · EMEA',
    focus: 'Enterprise Governance, Compliance & Partnerships',
    address: 'Shoreditch High Street, London',
  },
  {
    city: 'San Francisco',
    region: 'United States · Americas',
    focus: 'Applied Speech Research & Customer Solutions',
    address: 'Mission District, San Francisco, CA',
  },
];

const COMPANY_OPEN_ROLES = [
  {
    id: 'SR-ENG-01',
    title: 'Senior Frontend Platform Engineer',
    team: 'Product Engineering',
    location: 'Bengaluru / Remote',
    track: 'frontend',
  },
  {
    id: 'SR-SYS-02',
    title: 'Staff Distributed Systems Engineer (Voice Pipeline)',
    team: 'Core Infrastructure',
    location: 'Bengaluru / Hybrid',
    track: 'backend',
  },
  {
    id: 'SR-OPS-03',
    title: 'Enterprise Implementation & Product Ops Lead',
    team: 'Solutions & Strategy',
    location: 'London / Remote',
    track: 'behavioural',
  },
];

// ============================================================================
// NATURAL FEMALE TTS ENGINE (NEURAL VOICE RANKING + SENTENCE CHUNKING)
// ============================================================================

const PREFERRED_FEMALE_VOICE_PATTERNS = [
  /aria.*natural/i,
  /jenny.*natural/i,
  /sonia.*natural/i,
  /libby.*natural/i,
  /emma.*natural/i,
  /ava.*(premium|enhanced|natural|multilingual)?/i,
  /allison.*(premium|enhanced)?/i,
  /samantha.*(premium|enhanced)?/i,
  /google uk english female/i,
  /google us english/i,
  /microsoft aria/i,
  /microsoft jenny/i,
  /microsoft sonia/i,
  /microsoft zira/i,
  /karen/i,
  /moira/i,
  /serena/i,
  /tessa/i,
  /victoria/i,
  /nora/i,
  /fiona/i,
  /veena/i,
  /female/i,
];

function rankNaturalFemaleVoices(allVoices) {
  if (!Array.isArray(allVoices) || allVoices.length === 0) return [];
  const englishVoices = allVoices.filter((v) => /^en/i.test(v.lang || ''));
  const pool = englishVoices.length > 0 ? englishVoices : allVoices;

  const scored = pool.map((voice) => {
    const name = `${voice.name || ''} ${voice.voiceURI || ''}`;
    let score = 0;

    // Penalise clearly male voices so we prioritise natural female voices
    if (/(male|david|mark|daniel|george|james|ryan|guy|alex|fred|bruce|thomas|oliver|arthur)/i.test(name) && !/female/i.test(name)) {
      score -= 120;
    }
    if (/(natural|neural|online|enhanced|premium)/i.test(name)) {
      score += 45;
    }

    PREFERRED_FEMALE_VOICE_PATTERNS.forEach((pattern, idx) => {
      if (pattern.test(name)) {
        score += 140 - idx * 4;
      }
    });

    if (/en-(US|GB|IN|AU)/i.test(voice.lang || '')) {
      score += 10;
    }
    return { voice, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.map((item) => item.voice);
}

function splitIntoNaturalChunks(text) {
  const clean = (text || '').replace(/\s+/g, ' ').trim();
  if (!clean) return [];
  const sentences = clean.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [clean];
  return sentences.map((s) => s.trim()).filter(Boolean);
}

// ============================================================================
// SYNCBOT INTEGRATED ASSISTANT KNOWLEDGE & ACTION ROUTER
// ============================================================================

const SYNCBOT_QUICK_PROMPTS = [
  'How does SyncRuit work?',
  'Tell me about the company',
  'Try AI Voice Interview',
  'ATS & Webhook integrations',
  'Book an enterprise demo',
];

function generateSyncBotReply(input) {
  const q = (input || '').toLowerCase();

  if (/(company|about|who|founder|team|office|bengaluru|career|job|hiring at syncruit)/i.test(q)) {
    return {
      text: 'SyncRuit was founded in Bengaluru with hubs in London and San Francisco. We build human-reviewed AI recruitment infrastructure—and we’re also hiring engineers and ops leaders right now.',
      actions: [
        { label: 'Explore Company Page', type: 'workspace', target: 'company' },
        { label: 'View Open Roles', type: 'workspace', target: 'company', scroll: '#company-careers' },
      ],
    };
  }

  if (/(voice|interview|practice|coach|speak|tts|studio)/i.test(q)) {
    return {
      text: 'Our AI Interview Studio runs multi-turn voice and text interviews that adapt to a candidate’s actual resume and generate rubric-linked reports. I also use our upgraded natural female TTS engine!',
      actions: [
        { label: 'Launch Voice Studio', type: 'workspace', target: 'studio' },
        { label: 'Test Resume Parser', type: 'workspace', target: 'overview', scroll: '#resume-lab' },
      ],
    };
  }

  if (/(ats|command|pipeline|shortlist|candidate|blind|rubric)/i.test(q)) {
    return {
      text: 'Enterprise Command lets hiring teams manage multi-requisition boards, run AI batch screening, inspect timestamped transcript citations, toggle Blind Review masking, and require human approval before advancing candidates.',
      actions: [
        { label: 'Open Enterprise Command', type: 'workspace', target: 'command' },
        { label: 'Toggle Blind Review', type: 'blind' },
      ],
    };
  }

  if (/(api|webhook|sdk|security|rbac|retention|integrat|gdpr|privacy)/i.test(q)) {
    return {
      text: 'SyncRuit integrates cleanly via REST APIs, Node/Python SDKs, and HMAC-SHA256 signed webhooks. You can also test live webhook payloads and inspect RBAC permissions in our Developer Hub.',
      actions: [{ label: 'Open API & Governance', type: 'workspace', target: 'developers' }],
    };
  }

  if (/(demo|price|pricing|cost|sales|contact|walkthrough)/i.test(q)) {
    return {
      text: 'I can set up a tailored enterprise walkthrough with our solutions team—covering custom rubrics, ATS integration, and security governance.',
      actions: [
        { label: 'Book a Live Demo', type: 'demo' },
        { label: 'Estimate Team Load', type: 'workspace', target: 'overview', scroll: '#workflow-estimator' },
      ],
    };
  }

  if (/(light|dark|theme|mode)/i.test(q)) {
    return {
      text: 'You can switch between Obsidian Dark Mode and Architectural Light Mode anytime with our smooth bounce toggle—or let me flip it for you right now!',
      actions: [{ label: 'Switch Theme Now', type: 'theme' }],
    };
  }

  return {
    text: 'I’m SyncBot, your SyncRuit platform guide. SyncRuit automates recruitment from resume screening and voice interviews to structured, human-approved shortlisting. Where would you like to jump?',
    actions: [
      { label: 'Enterprise Command', type: 'workspace', target: 'command' },
      { label: 'AI Voice Studio', type: 'workspace', target: 'studio' },
      { label: 'About SyncRuit', type: 'workspace', target: 'company' },
    ],
  };
}

// ============================================================================
// UTILITY: RESUME-TO-RUBRIC REAL-TIME ANALYZER & AI RESPONSE ENGINE
// ============================================================================

function parseResumeAgainstRole(text, roleId) {
  const lower = (text || '').toLowerCase();
  const dictionaries = {
    frontend: [
      { key: 'react', label: 'React Architecture' },
      { key: 'typescript', label: 'TypeScript Safety' },
      { key: 'performance', label: 'Performance Profiling' },
      { key: 'canvas', label: 'Canvas / Visual UI' },
      { key: 'design system', label: 'Design Systems' },
      { key: 'accessibility', label: 'Accessibility' },
      { key: 'ci', label: 'CI Quality Gates' },
      { key: 'state', label: 'State Architecture' },
    ],
    backend: [
      { key: 'postgres', label: 'PostgreSQL Internals' },
      { key: 'idempoten', label: 'Idempotency Design' },
      { key: 'kafka', label: 'Event Streaming / Queues' },
      { key: 'webhook', label: 'Webhook Ingestion' },
      { key: 'migration', label: 'Zero-Downtime Migrations' },
      { key: 'tenant', label: 'Multi-Tenant Security' },
      { key: 'slo', label: 'Observability & SLOs' },
      { key: 'distributed', label: 'Distributed Systems' },
    ],
    behavioural: [
      { key: 'cross-functional', label: 'Cross-Functional Leadership' },
      { key: 'stakeholder', label: 'Stakeholder Alignment' },
      { key: 'launch', label: 'Launch Readiness' },
      { key: 'metrics', label: 'Metric-Driven Decisions' },
      { key: 'workflow', label: 'Process Architecture' },
      { key: 'analytics', label: 'Executive Analytics' },
      { key: 'roadmap', label: 'Roadmap Trade-Offs' },
      { key: 'enterprise', label: 'Enterprise SaaS Operations' },
    ],
  };

  const dict = dictionaries[roleId] || dictionaries.frontend;
  const matched = dict.filter((item) => lower.includes(item.key));
  const missing = dict.filter((item) => !lower.includes(item.key)).slice(0, 2);

  const coverageRatio = Math.min(1, matched.length / 5);
  const alignmentBand =
    coverageRatio >= 0.75
      ? 'High Evidence Alignment'
      : coverageRatio >= 0.4
      ? 'Moderate Alignment — Targeted Probes Queued'
      : 'Baseline Resume — Exploratory Interview Queued';

  const generatedProbes = [
    matched[0]
      ? `Explore production depth in ${matched[0].label}: ask for concrete architectural trade-offs and measurable outcomes.`
      : 'Establish core project ownership and role-relevant fundamentals.',
    missing[0]
      ? `Verify capability gap around ${missing[0].label} through a structured scenario follow-up.`
      : 'Probe cross-team collaboration and handling of ambiguous constraints.',
  ];

  return {
    matched: matched.map((m) => m.label),
    gaps: missing.map((m) => m.label),
    alignmentBand,
    generatedProbes,
    wordCount: text.trim().split(/\s+/).filter(Boolean).length,
  };
}

function evaluateAndFollowUp(answer, roleKey, styleId, turnIndex) {
  const lower = answer.toLowerCase();
  const wordCount = answer.trim().split(/\s+/).filter(Boolean).length;
  const detailed = wordCount >= 14;

  const detected = [
    'profile',
    'context',
    'virtual',
    'queue',
    'idempotent',
    'database',
    'cache',
    'latency',
    'stakeholder',
    'rollout',
    'metrics',
    'monitor',
    'trade-off',
    'test',
    'ci',
    'budget',
    'security',
    'tenant',
  ].filter((kw) => lower.includes(kw));

  const roleCfg = INTERVIEW_ROLES[roleKey] || INTERVIEW_ROLES.frontend;
  const nextQuestion = roleCfg.questions[turnIndex + 1];

  const rubric = {
    clarity: detailed ? 'Structured & Evidence-Backed' : 'Concise — Prompted for Concrete Example',
    depth: detected.length >= 2 ? 'Strong Role-Specific Grounding' : 'Developing — Exploring Trade-Offs',
    alignment: styleId === 'coach' ? 'Practice Feedback Active' : 'Mapped to Role Criteria',
    scoreSnapshot: {
      technical: Math.min(97, 76 + detected.length * 4 + (detailed ? 7 : 0)),
      communication: Math.min(96, 78 + (detailed ? 12 : 4)),
      roleFit: Math.min(96, 79 + detected.length * 3 + (detailed ? 6 : 0)),
    },
    tags: [
      ...(detected.length ? detected.slice(0, 3).map((t) => t.toUpperCase()) : ['ROLE-CONTEXT']),
      'TRANSCRIPT-LINKED',
      'HUMAN-REVIEW',
    ],
  };

  if (!nextQuestion) {
    return {
      reply:
        styleId === 'coach'
          ? 'Excellent wrap-up. Across all three turns, your strongest signal was grounding technical and collaborative decisions in concrete constraints. Your practice scorecard on the right is ready to review or copy.'
          : 'Thank you for walking through all three scenarios with clarity. I have compiled your timestamped transcript and structured competency brief for the hiring team to review.',
      rubric,
      completed: true,
    };
  }

  if (styleId === 'coach') {
    return {
      reply: detailed
        ? `Strong structure${
            detected.length ? ` — referencing ${detected.slice(0, 2).join(' and ')} adds clear credibility` : ''
          }. To elevate this further, state the alternative you ruled out. Next practice question: ${nextQuestion}`
        : `Good opening direction. Aim to frame context, action, and measurable outcome. Let’s try the next follow-up: ${nextQuestion}`,
      rubric,
      completed: false,
    };
  }

  return {
    reply: detailed
      ? `Clear reasoning${
          detected.length ? ` around ${detected.slice(0, 2).join(' and ')}` : ''
        }. ${nextQuestion}`
      : `Thanks for outlining that approach. Let’s build on it: ${nextQuestion}`,
    rubric,
    completed: false,
  };
}

// ============================================================================
// PRODUCTION ERROR BOUNDARY
// ============================================================================

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#090909] text-white flex items-center justify-center p-6">
          <div className="max-w-md rounded-3xl bg-[#111112] border border-[#242424] p-8 text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#DFFF00]/15 border border-[#DFFF00]/35 flex items-center justify-center mx-auto">
              <AlertCircle className="w-6 h-6 text-[#DFFF00]" />
            </div>
            <h2 className="text-lg font-semibold">Workspace Recovering</h2>
            <p className="text-sm text-zinc-400">
              An unexpected rendering state occurred. Reset the workspace to continue cleanly.
            </p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false })}
              className="px-5 py-2.5 rounded-full bg-[#DFFF00] text-[#090909] text-xs font-semibold cursor-pointer"
            >
              Reload SyncRuit
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// ============================================================================
// LIVING 3D NEON-YELLOW NEURAL CORE (ENHANCED 60FPS PARTICLE SPHERE)
// ============================================================================

const LivingNeuralOrb = ({ aiState = 'idle', compact = false, isLight = false, onInteract }) => {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0, tx: 0, ty: 0, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frameId;
    let width = 0;
    let height = 0;

    const count = compact ? 155 : 225;
    const nodes = Array.from({ length: count }, (_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      return {
        phi,
        theta,
        phase: Math.random() * Math.PI * 2,
        size: 1.0 + Math.random() * 1.55,
        whiteMix: Math.random() > 0.78 ? 1 : 0,
      };
    });

    const handleResize = () => {
      try {
        const rect = canvas.parentElement?.getBoundingClientRect();
        if (!rect) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = rect.width;
        height = rect.height;
        canvas.width = Math.max(1, Math.floor(width * dpr));
        canvas.height = Math.max(1, Math.floor(height * dpr));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      } catch {
        // Safe resize fallback
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    let t = 0;

    const render = () => {
      const speed =
        aiState === 'thinking'
          ? 2.6
          : aiState === 'speaking'
          ? 2.0
          : aiState === 'listening'
          ? 1.6
          : 0.72;
      t += 0.012 * speed;

      // Smooth pointer interpolation
      pointerRef.current.x += (pointerRef.current.tx - pointerRef.current.x) * 0.08;
      pointerRef.current.y += (pointerRef.current.ty - pointerRef.current.y) * 0.08;

      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;
      const baseR = Math.min(width, height) * (compact ? 0.35 : 0.33);

      const pulse =
        aiState === 'speaking'
          ? 1 + Math.sin(t * 7.5) * 0.14
          : aiState === 'listening'
          ? 1.06 + Math.sin(t * 5.2) * 0.09
          : aiState === 'thinking'
          ? 0.97 + Math.cos(t * 8.4) * 0.08
          : 1 + Math.sin(t * 1.9) * 0.035;

      // Volumetric Neon Yellow aura (theme-adapted for Light & Dark modes)
      const aura = ctx.createRadialGradient(cx, cy, baseR * 0.08, cx, cy, baseR * 1.68 * pulse);
      if (isLight) {
        aura.addColorStop(0, 'rgba(182, 224, 0, 0.34)');
        aura.addColorStop(0.45, 'rgba(223, 255, 0, 0.14)');
        aura.addColorStop(1, 'rgba(255, 255, 255, 0)');
      } else {
        aura.addColorStop(0, 'rgba(223, 255, 0, 0.25)');
        aura.addColorStop(0.45, 'rgba(223, 255, 0, 0.08)');
        aura.addColorStop(1, 'rgba(9, 9, 9, 0)');
      }
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, cy, baseR * 1.68 * pulse, 0, Math.PI * 2);
      ctx.fill();

      // Precision orbital telemetry rings
      for (let r = 0; r < 3; r++) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(t * (0.2 + r * 0.12) * (r % 2 === 0 ? 1 : -1));
        ctx.scale(1, 0.36 + r * 0.14);
        ctx.beginPath();
        ctx.arc(0, 0, baseR * (1.16 + r * 0.14) * pulse, 0, Math.PI * 2);
        ctx.strokeStyle = isLight
          ? r === 0
            ? 'rgba(74, 97, 0, 0.34)'
            : r === 1
            ? 'rgba(17, 17, 18, 0.14)'
            : 'rgba(120, 152, 0, 0.18)'
          : r === 0
          ? 'rgba(223, 255, 0, 0.28)'
          : r === 1
          ? 'rgba(255, 255, 255, 0.12)'
          : 'rgba(223, 255, 0, 0.1)';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      }

      const rotY = t * 0.72 + pointerRef.current.x * 0.75;
      const rotX = Math.sin(t * 0.42) * 0.32 + pointerRef.current.y * 0.55;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const projected = [];
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const amp =
          aiState === 'speaking'
            ? 0.18
            : aiState === 'thinking'
            ? 0.15
            : aiState === 'listening'
            ? 0.12
            : 0.045;
        const wave =
          1 +
          Math.sin(n.phi * 4 + t * 3 + n.phase) * amp +
          Math.cos(n.theta * 3 - t * 2.2) * (amp * 0.65);

        const r = baseR * wave * pulse;
        const x = r * Math.sin(n.phi) * Math.cos(n.theta);
        const y = r * Math.cos(n.phi);
        const z = r * Math.sin(n.phi) * Math.sin(n.theta);

        const x1 = x * cosY - z * sinY;
        const z1 = x * sinY + z * cosY;
        const y2 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;

        const persp = 420 / (420 - z2);
        projected.push({
          sx: cx + x1 * persp,
          sy: cy + y2 * persp,
          z: z2,
          size: n.size * persp,
          whiteMix: n.whiteMix,
        });
      }

      projected.sort((a, b) => a.z - b.z);

      // Luminous neural filaments
      ctx.lineWidth = 0.65;
      for (let i = 0; i < projected.length; i += 2) {
        const a = projected[i];
        if (a.z < -baseR * 0.15) continue;
        for (let j = i + 1; j < Math.min(i + 12, projected.length); j++) {
          const b = projected[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < baseR * 0.36) {
            const alpha = (1 - dist / (baseR * 0.36)) * (isLight ? 0.28 : 0.25);
            ctx.strokeStyle = isLight
              ? `rgba(74, 97, 0, ${alpha})`
              : `rgba(223, 255, 0, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }

      // Render front & back particles
      for (let i = 0; i < projected.length; i++) {
        const pt = projected[i];
        const depth = (pt.z + baseR) / (2 * baseR);
        const alpha = Math.max(0.18, Math.min(0.96, depth * 0.96));
        ctx.fillStyle = isLight
          ? pt.whiteMix
            ? `rgba(17, 17, 18, ${alpha})`
            : `rgba(104, 136, 0, ${alpha})`
          : pt.whiteMix
          ? `rgba(255, 255, 255, ${alpha})`
          : `rgba(223, 255, 0, ${alpha})`;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, Math.max(0.85, pt.size), 0, Math.PI * 2);
        ctx.fill();
      }

      frameId = window.requestAnimationFrame(render);
    };

    render();
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [aiState, compact, isLight]);

  return (
    <div
      onClick={onInteract}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        pointerRef.current.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        pointerRef.current.active = true;
      }}
      onMouseLeave={() => {
        pointerRef.current.tx = 0;
        pointerRef.current.ty = 0;
        pointerRef.current.active = false;
      }}
      className={`relative w-full ${
        compact ? 'h-[195px]' : 'h-[235px] sm:h-[260px]'
      } flex items-center justify-center cursor-crosshair select-none`}
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
      <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1 rounded-full bg-[#090909]/85 backdrop-blur-md border border-[#242424] text-[11px] font-medium text-zinc-200 whitespace-nowrap">
        <span
          className="w-1.5 h-1.5 rounded-full animate-pulse"
          style={{
            backgroundColor: PALETTE.volt,
            boxShadow: `0 0 10px ${PALETTE.volt}`,
          }}
        />
        <span>
          {aiState === 'listening'
            ? 'Listening to Voice...'
            : aiState === 'thinking'
            ? 'Analysing Response...'
            : aiState === 'speaking'
            ? 'Speaking Live'
            : 'Voice AI Core Ready'}
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// REACTIVE VOICE WAVEFORM & COMPETENCY RADAR
// ============================================================================

const VoiceWaveform = ({ active }) => {
  const heights = [30, 62, 90, 48, 82, 100, 56, 76, 40, 68, 86, 44];
  return (
    <div className="flex items-center gap-[3px] h-5" aria-hidden="true">
      {heights.map((h, i) => (
        <span
          key={i}
          className="w-[2.5px] rounded-full transition-all duration-300"
          style={{
            height: active ? `${h}%` : '22%',
            backgroundColor: active ? PALETTE.volt : '#3f3f46',
            animation: active ? `wavePulse 0.85s ease-in-out ${i * 0.06}s infinite alternate` : 'none',
          }}
        />
      ))}
    </div>
  );
};

const CompetencyRadar = ({ competencies, compareCompetencies = null, isLight = false }) => {
  const size = 232;
  const center = size / 2;
  const radius = 76;
  const rings = [0.33, 0.66, 1];

  const getPt = (idx, total, ratio) => {
    const angle = (Math.PI * 2 * idx) / total - Math.PI / 2;
    return {
      x: center + Math.cos(angle) * radius * ratio,
      y: center + Math.sin(angle) * radius * ratio,
    };
  };

  const mainPoly = competencies
    .map((c, i) => {
      const pt = getPt(i, competencies.length, c.value / 100);
      return `${pt.x},${pt.y}`;
    })
    .join(' ');

  const comparePoly = compareCompetencies
    ? compareCompetencies
        .map((c, i) => {
          const pt = getPt(i, compareCompetencies.length, c.value / 100);
          return `${pt.x},${pt.y}`;
        })
        .join(' ')
    : null;

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="w-full max-w-[250px] mx-auto overflow-visible">
      {rings.map((lvl) => (
        <polygon
          key={lvl}
          points={competencies
            .map((_, i) => {
              const p = getPt(i, competencies.length, lvl);
              return `${p.x},${p.y}`;
            })
            .join(' ')}
          fill="none"
          stroke={isLight ? '#D4D8CC' : '#242424'}
          strokeWidth="1"
        />
      ))}

      {competencies.map((c, i) => {
        const outer = getPt(i, competencies.length, 1);
        const labelPt = getPt(i, competencies.length, 1.24);
        return (
          <g key={c.label}>
            <line
              x1={center}
              y1={center}
              x2={outer.x}
              y2={outer.y}
              stroke={isLight ? '#D4D8CC' : '#242424'}
              strokeWidth="1"
            />
            <text
              x={labelPt.x}
              y={labelPt.y}
              textAnchor="middle"
              dominantBaseline="middle"
              fill={isLight ? '#474A44' : '#A1A1AA'}
              fontSize="9.5"
              fontWeight="500"
            >
              {c.label}
            </text>
          </g>
        );
      })}

      {comparePoly && (
        <polygon
          points={comparePoly}
          fill={isLight ? '#111112' : '#FFFFFF'}
          fillOpacity="0.08"
          stroke={isLight ? '#111112' : '#FFFFFF'}
          strokeOpacity={isLight ? '0.55' : '0.6'}
          strokeWidth="1.4"
          strokeDasharray="4 3"
        />
      )}

      <polygon
        points={mainPoly}
        fill={isLight ? '#9DC600' : PALETTE.volt}
        fillOpacity={isLight ? '0.24' : '0.16'}
        stroke={isLight ? '#5B7600' : PALETTE.volt}
        strokeWidth="2"
      />

      {competencies.map((c, i) => {
        const pt = getPt(i, competencies.length, c.value / 100);
        return (
          <circle
            key={c.label}
            cx={pt.x}
            cy={pt.y}
            r="3.2"
            fill={isLight ? '#FFFFFF' : PALETTE.black}
            stroke={isLight ? '#5B7600' : PALETTE.volt}
            strokeWidth="2"
          />
        );
      })}
    </svg>
  );
};

// ============================================================================
// MAIN SCALED PLATFORM COMPONENT
// ============================================================================

function SyncRuitPlatform() {
  // Global Navigation, Workspaces, Theme, Command Palette & Demo Modal State
  const [activeWorkspace, setActiveWorkspace] = useState('overview'); // 'overview' | 'command' | 'studio' | 'developers' | 'company'
  const [theme, setTheme] = useState('dark'); // 'dark' | 'light'
  const [themeBouncing, setThemeBouncing] = useState(false);
  const [showGoToTop, setShowGoToTop] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteQuery, setPaletteQuery] = useState('');
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [femaleVoices, setFemaleVoices] = useState([]);
  const [selectedVoiceName, setSelectedVoiceName] = useState('');
  const [blindReview, setBlindReview] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);
  const [demoDone, setDemoDone] = useState(false);
  const [demoForm, setDemoForm] = useState({
    name: '',
    email: '',
    company: '',
    focus: 'Enterprise Hiring Automation',
  });
  const [toast, setToast] = useState(null);

  // Overview Workspace State
  const [heroMode, setHeroMode] = useState('voice');
  const [stageIdx, setStageIdx] = useState(0);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [openFaq, setOpenFaq] = useState(0);

  // Interactive Workflow Capacity Estimator (User-driven inputs, no fabricated claims)
  const [estRoles, setEstRoles] = useState(8);
  const [estApplicantsPerRole, setEstApplicantsPerRole] = useState(90);
  const [estManualMins, setEstManualMins] = useState(14);

  // Live Resume-to-Rubric Parser State
  const [parserRole, setParserRole] = useState('frontend');
  const [resumeDraft, setResumeDraft] = useState(SAMPLE_RESUMES.frontend);

  // Enterprise Command ATS Workspace State
  const [candidates, setCandidates] = useState(INITIAL_CANDIDATES);
  const [selectedReqId, setSelectedReqId] = useState('req-fe');
  const [commandView, setCommandView] = useState('board'); // 'board' | 'table'
  const [stageFilter, setStageFilter] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCandidateId, setSelectedCandidateId] = useState('CND-401');
  const [batchScreening, setBatchScreening] = useState(false);
  const [offerModalCandidate, setOfferModalCandidate] = useState(null);

  // Overview Candidate Intelligence Comparison State
  const [overlayCompare, setOverlayCompare] = useState(true);
  const [rubricWeights, setRubricWeights] = useState({ technical: 40, communication: 30, collaboration: 30 });

  // Full-Screen & Embedded AI Interview Studio State
  const [roleTrack, setRoleTrack] = useState('frontend');
  const [interviewStyle, setInterviewStyle] = useState('balanced');
  const [customResumeContext, setCustomResumeContext] = useState(INTERVIEW_ROLES.frontend.resumeNote);
  const [turnIndex, setTurnIndex] = useState(0);
  const [interviewComplete, setInterviewComplete] = useState(false);
  const [aiState, setAiState] = useState('idle');
  const [userInput, setUserInput] = useState('');
  const [messages, setMessages] = useState([
    { id: 'welcome-0', role: 'ai', text: INTERVIEW_ROLES.frontend.questions[0] },
  ]);
  const [report, setReport] = useState({
    clarity: 'Awaiting candidate response',
    depth: 'Resume-aware rubric active',
    alignment: 'Predefined criteria loaded',
    scoreSnapshot: { technical: 0, communication: 0, roleFit: 0 },
    tags: ['RESUME-AWARE', 'VOICE-READY', 'HUMAN-REVIEW'],
  });

  // Developer & Governance Hub State
  const [selectedEvent, setSelectedEvent] = useState('interview.completed');
  const [codeLang, setCodeLang] = useState('node'); // 'curl' | 'node' | 'python'
  const [webhookLog, setWebhookLog] = useState([]);
  const [retentionWindow, setRetentionWindow] = useState('90 Days');

  // SyncBot Integrated Chat Assistant State
  const [botOpen, setBotOpen] = useState(false);
  const [botInput, setBotInput] = useState('');
  const [botThinking, setBotThinking] = useState(false);
  const [botVoiceReply, setBotVoiceReply] = useState(false);
  const [botMessages, setBotMessages] = useState([
    {
      id: 'bot-welcome',
      role: 'bot',
      text: 'Hi! I’m SyncBot, your intelligent guide to SyncRuit. Ask me about our AI Voice Studio, Enterprise ATS Command, API webhooks, or our company & open roles.',
      actions: [
        { label: 'Open Enterprise Command', type: 'workspace', target: 'command' },
        { label: 'Explore Company', type: 'workspace', target: 'company' },
      ],
    },
  ]);

  // Refs
  const inputRef = useRef(null);
  const chatScrollRef = useRef(null);
  const botScrollRef = useRef(null);
  const streamRef = useRef(null);
  const recognitionRef = useRef(null);
  const paletteInputRef = useRef(null);
  const speechTokenRef = useRef(0);

  const isLight = theme === 'light';
  const activeStage = JOURNEY_STAGES[stageIdx];
  const currentRole = INTERVIEW_ROLES[roleTrack];
  const parsedResume = useMemo(
    () => parseResumeAgainstRole(resumeDraft, parserRole),
    [resumeDraft, parserRole]
  );

  // Workflow Estimator calculations (strictly derived from user sliders)
  const totalMonthlyApplicants = estRoles * estApplicantsPerRole;
  const currentManualHours = Math.round((totalMonthlyApplicants * estManualMins) / 60);
  const structuredReviewHours = Math.max(4, Math.round((totalMonthlyApplicants * 3) / 60));
  const reclaimedHours = Math.max(0, currentManualHours - structuredReviewHours);

  // Enterprise Command Filtered Candidates
  const reqCandidates = useMemo(
    () => candidates.filter((c) => c.reqId === selectedReqId),
    [candidates, selectedReqId]
  );

  const filteredCandidates = useMemo(() => {
    return reqCandidates.filter((c) => {
      const matchesStage = stageFilter === 'ALL' || c.stage === stageFilter;
      const query = searchTerm.trim().toLowerCase();
      const matchesQuery =
        !query ||
        c.realName.toLowerCase().includes(query) ||
        c.maskedName.toLowerCase().includes(query) ||
        c.headline.toLowerCase().includes(query) ||
        c.id.toLowerCase().includes(query);
      return matchesStage && matchesQuery;
    });
  }, [reqCandidates, stageFilter, searchTerm]);

  const activeCandidate =
    candidates.find((c) => c.id === selectedCandidateId) || reqCandidates[0] || candidates[0];
  const compareCandidate =
    reqCandidates.find((c) => c.id !== activeCandidate?.id) ||
    candidates.find((c) => c.id !== activeCandidate?.id);
  const activeReq = REQUISITIONS.find((r) => r.id === selectedReqId) || REQUISITIONS[0];

  const notify = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3400);
  }, []);

  // Load & rank natural female Web Speech voices cleanly across browsers
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    const loadVoices = () => {
      try {
        const raw = window.speechSynthesis.getVoices();
        if (!raw || raw.length === 0) return;
        const ranked = rankNaturalFemaleVoices(raw);
        setFemaleVoices(ranked.slice(0, 8));
        setSelectedVoiceName((prev) => prev || ranked[0]?.name || '');
      } catch {
        // Safe fallback
      }
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
    return () => {
      try {
        window.speechSynthesis.onvoiceschanged = null;
      } catch {
        // Ignore
      }
    };
  }, []);

  // Smooth Go-To-Top button visibility listener
  useEffect(() => {
    const onScroll = () => {
      setShowGoToTop(window.scrollY > 320);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Auto-scroll SyncBot chat feed
  useEffect(() => {
    if (botScrollRef.current) {
      botScrollRef.current.scrollTop = botScrollRef.current.scrollHeight;
    }
  }, [botMessages, botThinking, botOpen]);

  // Dark / Light Mode toggle with smooth tactile spring-bounce transition
  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      notify(next === 'light' ? 'Switched to Architectural Light Mode' : 'Switched to Obsidian Dark Mode');
      return next;
    });
    setThemeBouncing(true);
    setTimeout(() => setThemeBouncing(false), 560);
  }, [notify]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Global Command Palette Shortcut (Ctrl+K / Cmd+K) & Escape handlers
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
        setDemoOpen(false);
        setOfferModalCandidate(null);
        setBotOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (paletteOpen) {
      setTimeout(() => paletteInputRef.current?.focus(), 60);
    } else {
      setPaletteQuery('');
    }
  }, [paletteOpen]);

  // Gentle auto-walkthrough for 6-stage journey on Overview
  useEffect(() => {
    if (!autoAdvance || activeWorkspace !== 'overview') return;
    const id = setInterval(() => {
      setStageIdx((prev) => (prev + 1) % JOURNEY_STAGES.length);
    }, 5200);
    return () => clearInterval(id);
  }, [autoAdvance, activeWorkspace]);

  // Auto-scroll interview chat container
  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages, aiState]);

  // Cleanup speech & streaming timers on unmount
  useEffect(() => {
    return () => {
      if (streamRef.current) clearInterval(streamRef.current);
      try {
        speechTokenRef.current += 1;
        window.speechSynthesis?.cancel();
      } catch {
        // Ignore
      }
    };
  }, []);

  const switchWorkspace = useCallback((workspaceId, scrollTarget = null) => {
    setActiveWorkspace(workspaceId);
    setMobileNavOpen(false);
    setPaletteOpen(false);
    if (scrollTarget) {
      setTimeout(() => {
        const el = document.querySelector(scrollTarget);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  // Natural Female TTS Engine (Ranked Neural Voice + Sentence Cadence Chunking)
  const speakAloud = useCallback(
    (text, forceSpeak = false) => {
      if (!voiceEnabled && !forceSpeak) return;
      try {
        if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
        window.speechSynthesis.cancel();
        const myToken = ++speechTokenRef.current;
        const chunks = splitIntoNaturalChunks(text);
        if (chunks.length === 0) return;

        const allVoices = window.speechSynthesis.getVoices();
        const chosenVoice =
          allVoices.find((v) => v.name === selectedVoiceName) ||
          femaleVoices[0] ||
          rankNaturalFemaleVoices(allVoices)[0] ||
          null;

        const speakChunk = (idx) => {
          if (myToken !== speechTokenRef.current) return;
          if (idx >= chunks.length) {
            setAiState((curr) => (curr === 'speaking' ? 'idle' : curr));
            return;
          }
          const utterance = new SpeechSynthesisUtterance(chunks[idx]);
          if (chosenVoice) {
            utterance.voice = chosenVoice;
            utterance.lang = chosenVoice.lang || 'en-US';
          } else {
            utterance.lang = 'en-US';
          }
          // Calibrated cadence for warm, natural female speech
          utterance.rate = 0.96;
          utterance.pitch = 1.07;
          utterance.volume = 1.0;

          utterance.onend = () => {
            if (myToken !== speechTokenRef.current) return;
            setTimeout(() => speakChunk(idx + 1), 110);
          };
          utterance.onerror = () => {
            if (myToken === speechTokenRef.current) {
              setAiState((curr) => (curr === 'speaking' ? 'idle' : curr));
            }
          };
          window.speechSynthesis.speak(utterance);
        };

        speakChunk(0);
      } catch {
        // Browser speech fallback
      }
    },
    [voiceEnabled, selectedVoiceName, femaleVoices]
  );

  // SyncBot message submission & action handler
  const handleBotSend = (raw) => {
    const clean = raw.trim();
    if (!clean || botThinking) return;

    setBotMessages((prev) => [...prev, { id: `bu-${Date.now()}`, role: 'user', text: clean }]);
    setBotInput('');
    setBotThinking(true);

    setTimeout(() => {
      const response = generateSyncBotReply(clean);
      setBotMessages((prev) => [
        ...prev,
        {
          id: `bb-${Date.now()}`,
          role: 'bot',
          text: response.text,
          actions: response.actions,
        },
      ]);
      setBotThinking(false);
      if (botVoiceReply && voiceEnabled) {
        speakAloud(response.text);
      }
    }, 420);
  };

  const handleBotAction = (action) => {
    if (action.type === 'workspace') {
      switchWorkspace(action.target, action.scroll || null);
      setBotOpen(false);
    } else if (action.type === 'demo') {
      setBotOpen(false);
      setDemoDone(false);
      setDemoOpen(true);
    } else if (action.type === 'theme') {
      toggleTheme();
    } else if (action.type === 'blind') {
      setBlindReview((prev) => {
        const next = !prev;
        notify(next ? 'Blind Review masking active across workspaces' : 'Candidate names visible');
        return next;
      });
    }
  };

  const handleHeroVoiceSample = () => {
    setHeroMode('voice');
    setAiState('speaking');
    const intro =
      'Hello, I am SyncRuit AI. I screen resumes against predefined role rubrics, run live voice interviews with context-aware follow-ups, and deliver transparent evaluation briefs to your hiring team.';
    if (voiceEnabled) {
      speakAloud(intro);
      notify('AI Interviewer speaking live — toggle Voice anytime in the top bar.');
    } else {
      notify('Turn Voice On in the top bar to hear the AI Interviewer speak aloud.');
    }
    setTimeout(() => {
      setAiState((curr) => (curr === 'speaking' ? 'idle' : curr));
    }, 5400);
  };

  // Switch Interview Role or Style
  const handleSwitchTrack = (nextRole, nextStyle = interviewStyle, customNote = null) => {
    if (streamRef.current) clearInterval(streamRef.current);
    try {
      window.speechSynthesis?.cancel();
    } catch {
      // Ignore
    }
    const cfg = INTERVIEW_ROLES[nextRole] || INTERVIEW_ROLES.frontend;
    setRoleTrack(nextRole);
    setInterviewStyle(nextStyle);
    setCustomResumeContext(customNote || cfg.resumeNote);
    setTurnIndex(0);
    setInterviewComplete(false);
    setAiState('idle');
    setUserInput('');
    setMessages([{ id: `start-${Date.now()}`, role: 'ai', text: cfg.questions[0] }]);
    setReport({
      clarity: 'Awaiting candidate response',
      depth: 'Resume-aware rubric active',
      alignment: `${cfg.label} criteria loaded`,
      scoreSnapshot: { technical: 0, communication: 0, roleFit: 0 },
      tags: ['RESUME-AWARE', cfg.style.toUpperCase()],
    });
  };

  // Launch parsed resume directly into Full-Screen AI Interview Studio
  const launchInterviewFromResume = () => {
    const matchedSummary = parsedResume.matched.length
      ? `Parsed Resume Highlights: ${parsedResume.matched.slice(0, 4).join(', ')}. Queued Probe: ${parsedResume.generatedProbes[0]}`
      : INTERVIEW_ROLES[parserRole].resumeNote;
    handleSwitchTrack(parserRole, 'balanced', matchedSummary);
    switchWorkspace('studio');
    notify('Resume evidence loaded directly into AI Interview Studio');
    setTimeout(() => inputRef.current?.focus(), 350);
  };

  // Send answer in AI Interview Studio
  const handleSendAnswer = (raw) => {
    const clean = raw.trim();
    if (!clean || aiState === 'thinking' || aiState === 'speaking' || interviewComplete) return;

    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: 'user', text: clean }]);
    setUserInput('');
    setAiState('thinking');

    const { reply, rubric, completed } = evaluateAndFollowUp(
      clean,
      roleTrack,
      interviewStyle,
      turnIndex
    );

    setTimeout(() => {
      setReport(rubric);
      setTurnIndex((prev) => Math.min(2, prev + 1));
      if (completed) setInterviewComplete(true);

      const aiId = `ai-${Date.now()}`;
      setMessages((prev) => [...prev, { id: aiId, role: 'ai', text: '' }]);
      setAiState('speaking');
      speakAloud(reply);

      const words = reply.split(' ');
      let idx = 0;
      streamRef.current = setInterval(() => {
        idx += 1;
        setMessages((prev) =>
          prev.map((m) => (m.id === aiId ? { ...m, text: words.slice(0, idx).join(' ') } : m))
        );
        if (idx >= words.length) {
          clearInterval(streamRef.current);
          setAiState('idle');
        }
      }, 32);
    }, 550);
  };

  // Microphone toggle with graceful browser fallback
  const handleMicToggle = () => {
    if (aiState === 'listening') {
      try {
        recognitionRef.current?.stop();
      } catch {
        // Ignore
      }
      setAiState('idle');
      return;
    }

    const SpeechRec =
      typeof window !== 'undefined' &&
      (window.SpeechRecognition || window.webkitSpeechRecognition);
    const sampleForTurn =
      currentRole.sampleAnswers[Math.min(turnIndex, currentRole.sampleAnswers.length - 1)];

    if (SpeechRec) {
      try {
        const rec = new SpeechRec();
        rec.lang = 'en-US';
        rec.interimResults = true;
        recognitionRef.current = rec;
        setAiState('listening');
        notify('Microphone active — speak your response now');

        rec.onresult = (event) => {
          let transcript = '';
          for (let i = 0; i < event.results.length; i++) {
            transcript += event.results[i][0].transcript;
          }
          setUserInput(transcript);
        };
        rec.onerror = () => {
          setAiState('idle');
          setUserInput(sampleForTurn);
          notify('Mic unavailable — inserted sample voice transcript for live testing');
        };
        rec.onend = () => setAiState('idle');
        rec.start();
        return;
      } catch {
        // Fall through to simulated live dictation
      }
    }

    setAiState('listening');
    notify('Simulating real-time voice transcription...');
    const words = sampleForTurn.split(' ');
    let i = 0;
    const timer = setInterval(() => {
      i += 3;
      setUserInput(words.slice(0, i).join(' '));
      if (i >= words.length) {
        clearInterval(timer);
        setAiState('idle');
      }
    }, 75);
  };

  // Enterprise Command Pipeline Actions
  const toggleHumanApproval = (candId) => {
    setCandidates((prev) =>
      prev.map((c) => {
        if (c.id !== candId) return c;
        const nextApproved = !c.humanApproved;
        notify(
          nextApproved
            ? `${blindReview ? c.maskedName : c.realName} approved by hiring manager`
            : `${blindReview ? c.maskedName : c.realName} returned to hiring review`
        );
        return { ...c, humanApproved: nextApproved };
      })
    );
  };

  const advanceCandidateStage = (candId) => {
    setCandidates((prev) =>
      prev.map((c) => {
        if (c.id !== candId) return c;
        const idx = PIPELINE_STAGES.indexOf(c.stage);
        const nextStage = PIPELINE_STAGES[Math.min(PIPELINE_STAGES.length - 1, idx + 1)];
        notify(`Moved ${blindReview ? c.maskedName : c.realName} to ${nextStage}`);
        return { ...c, stage: nextStage, humanApproved: true };
      })
    );
  };

  const runBatchAiScreen = () => {
    setBatchScreening(true);
    notify('AI Resume Parser & Rubric Engine evaluating queued candidates...');
    setTimeout(() => {
      setCandidates((prev) =>
        prev.map((c) =>
          c.reqId === selectedReqId && c.stage === 'Screened'
            ? {
                ...c,
                stage: 'AI Interviewed',
                commSignal: 'Completed automated AI interview; structured transcript ready for panel review.',
              }
            : c
        )
      );
      setBatchScreening(false);
      notify('Queued applicants updated with structured interview briefs.');
    }, 1150);
  };

  // Copy text helper
  const copyToClipboard = (text, label) => {
    try {
      navigator.clipboard?.writeText(text);
      notify(`${label} copied to clipboard`);
    } catch {
      notify(`${label} ready`);
    }
  };

  // Developer Webhook Simulator
  const triggerWebhookTest = () => {
    const evt = WEBHOOK_EVENTS[selectedEvent];
    const delivery = {
      id: `wh_${Date.now().toString().slice(-6)}`,
      event: evt.label,
      status: '200 OK',
      latency: `${38 + Math.floor(Math.random() * 44)}ms`,
      time: new Date().toLocaleTimeString(),
    };
    setWebhookLog((prev) => [delivery, ...prev.slice(0, 4)]);
    notify(`Signed webhook ${evt.label} delivered (${delivery.latency})`);
  };

  const getApiSnippet = () => {
    const evt = WEBHOOK_EVENTS[selectedEvent];
    if (codeLang === 'curl') {
      return `curl -X POST https://api.syncruit.ai/v1/interviews \\
  -H "Authorization: Bearer $SYNCRUIT_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "requisition_id": "${evt.payload.requisition_id}",
    "candidate_id": "${evt.payload.candidate_id}",
    "mode": "voice_and_text",
    "human_review_gate": true
  }'`;
    }
    if (codeLang === 'python') {
      return `from syncruit import SyncRuitClient

client = SyncRuitClient(api_key="sk_live_...")
session = client.interviews.create(
    requisition_id="${evt.payload.requisition_id}",
    candidate_id="${evt.payload.candidate_id}",
    resume_aware=True,
    blind_review_default=True,
)
print(session.report_url)`;
    }
    return `import { SyncRuit } from '@syncruit/sdk';

const syncruit = new SyncRuit({ apiKey: process.env.SYNCRUIT_API_KEY });

const interview = await syncruit.interviews.create({
  requisitionId: '${evt.payload.requisition_id}',
  candidateId: '${evt.payload.candidate_id}',
  resumeAware: true,
  webhookEvent: '${evt.label}',
  humanReviewGate: true,
});`;
  };

  // Command Palette Action Registry
  const paletteActions = [
    {
      label: 'Open Platform Overview',
      hint: 'Workspace',
      icon: Globe,
      run: () => switchWorkspace('overview'),
    },
    {
      label: 'Open Enterprise Command (Live ATS Cockpit)',
      hint: 'Workspace',
      icon: LayoutGrid,
      run: () => switchWorkspace('command'),
    },
    {
      label: 'Launch Full-Screen AI Interview Studio',
      hint: 'Voice & Text',
      icon: Radio,
      run: () => switchWorkspace('studio'),
    },
    {
      label: 'Open API Webhooks & Security Governance Hub',
      hint: 'Developers',
      icon: Code2,
      run: () => switchWorkspace('developers'),
    },
    {
      label: 'Open Company Page (Mission, Team & Careers)',
      hint: 'Workspace',
      icon: Building2,
      run: () => switchWorkspace('company'),
    },
    {
      label: isLight ? 'Switch to Obsidian Dark Mode' : 'Switch to Architectural Light Mode',
      hint: 'Theme',
      icon: isLight ? Moon : Sun,
      run: () => {
        toggleTheme();
        setPaletteOpen(false);
      },
    },
    {
      label: 'Ask SyncBot Assistant',
      hint: 'Chat',
      icon: Bot,
      run: () => {
        setPaletteOpen(false);
        setBotOpen(true);
      },
    },
    {
      label: 'Jump to Live Resume-to-Rubric Parser',
      hint: 'Lab',
      icon: FileSearch,
      run: () => switchWorkspace('overview', '#resume-lab'),
    },
    {
      label: voiceEnabled ? 'Mute AI Voice Synthesis' : 'Enable AI Voice Synthesis',
      hint: 'Audio',
      icon: voiceEnabled ? VolumeX : Volume2,
      run: () => {
        setVoiceEnabled((v) => !v);
        setPaletteOpen(false);
        notify(voiceEnabled ? 'AI Voice muted' : 'AI Voice enabled');
      },
    },
    {
      label: blindReview ? 'Disable Blind Review Masking' : 'Enable Blind Review Masking',
      hint: 'Fairness',
      icon: blindReview ? Eye : EyeOff,
      run: () => {
        setBlindReview((b) => !b);
        setPaletteOpen(false);
        notify(blindReview ? 'Candidate names visible' : 'Blind Review masking active across workspaces');
      },
    },
    {
      label: 'Book an Enterprise Demo',
      hint: 'Action',
      icon: Calendar,
      run: () => {
        setPaletteOpen(false);
        setDemoDone(false);
        setDemoOpen(true);
      },
    },
  ].filter((a) => a.label.toLowerCase().includes(paletteQuery.toLowerCase()));

  // Weighted composite score helper for transparent rubric sliders
  const computeWeightedScore = (cand) => {
    if (!cand) return 0;
    const totalW = rubricWeights.technical + rubricWeights.communication + rubricWeights.collaboration || 1;
    const tech = cand.competencies[0]?.value || 85;
    const comm = cand.competencies[2]?.value || 85;
    const collab = cand.competencies[4]?.value || 85;
    return Math.round(
      (tech * rubricWeights.technical +
        comm * rubricWeights.communication +
        collab * rubricWeights.collaboration) /
        totalW
    );
  };

  const handleSubmitDemo = (e) => {
    e.preventDefault();
    if (!demoForm.name.trim() || !demoForm.email.trim()) return;
    setDemoDone(true);
    notify('Demo request confirmed — our team will follow up shortly.');
  };

  // ============================================================================
  // REUSABLE INTERACTIVE INTERVIEW STUDIO PANEL (EMBEDDED OR FULL-SCREEN)
  // ============================================================================
  const renderInterviewStudioPanel = (isFullScreen = false) => (
    <div className="rounded-[30px] p-[1px] bg-gradient-to-b from-[#DFFF00]/45 via-[#242424] to-[#1A1A1A] shadow-[0_30px_90px_-20px_rgba(0,0,0,0.95)]">
      <div className="rounded-[29px] bg-[#0E0E0F] overflow-hidden">
        {/* Studio Control Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-3.5 border-b border-[#242424] bg-[#131314]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 mr-1">
              Role:
            </span>
            {Object.values(INTERVIEW_ROLES).map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => handleSwitchTrack(r.id, interviewStyle)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                  roleTrack === r.id
                    ? 'bg-[#DFFF00] text-[#090909] border-[#DFFF00]'
                    : 'bg-[#18181A] text-zinc-300 border-[#242424] hover:border-zinc-500'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Multi-Turn Question Progress Pills */}
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#090909] border border-[#242424] text-[11px] font-mono text-zinc-400">
              <span>Turn</span>
              {[0, 1, 2].map((qIdx) => (
                <span
                  key={qIdx}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    interviewComplete || qIdx < turnIndex
                      ? 'bg-[#DFFF00]'
                      : qIdx === turnIndex
                      ? 'bg-white animate-pulse'
                      : 'bg-[#2A2A2D]'
                  }`}
                />
              ))}
              <span className="text-[#DFFF00] ml-0.5">
                {interviewComplete ? 'DONE' : `Q${turnIndex + 1}/3`}
              </span>
            </div>

            <select
              aria-label="Interview style"
              value={interviewStyle}
              onChange={(e) => handleSwitchTrack(roleTrack, e.target.value)}
              className="rounded-full bg-[#18181A] border border-[#242424] px-3 py-1.5 text-xs text-zinc-200 focus:outline-none focus:border-[#DFFF00]/60 cursor-pointer"
            >
              {INTERVIEW_STYLES.map((st) => (
                <option key={st.id} value={st.id}>
                  {st.label}
                </option>
              ))}
            </select>

            {femaleVoices.length > 0 && (
              <select
                aria-label="Natural female voice"
                value={selectedVoiceName}
                onChange={(e) => {
                  setSelectedVoiceName(e.target.value);
                  notify(`Natural female voice set to ${e.target.value}`);
                }}
                className="hidden xl:block max-w-[165px] truncate rounded-full bg-[#18181A] border border-[#242424] px-3 py-1.5 text-xs text-zinc-200 focus:outline-none focus:border-[#DFFF00]/60 cursor-pointer"
                title="Select Natural Female TTS Voice"
              >
                {femaleVoices.map((v) => (
                  <option key={v.name} value={v.name}>
                    {v.name}
                  </option>
                ))}
              </select>
            )}

            <button
              type="button"
              onClick={() => handleSwitchTrack(roleTrack, interviewStyle)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#18181A] border border-[#242424] text-xs text-zinc-300 hover:text-white cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>

        {/* Studio 3-Column Engine */}
        <div className="grid lg:grid-cols-12">
          {/* Left: 3D Neural Orb + Resume Context */}
          <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#242424] p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <LivingNeuralOrb
                aiState={aiState}
                compact={!isFullScreen}
                isLight={isLight}
                onInteract={() => {
                  const lastAi = [...messages].reverse().find((m) => m.role === 'ai');
                  if (lastAi) {
                    setAiState('speaking');
                    speakAloud(lastAi.text);
                  }
                }}
              />
              {selectedVoiceName && (
                <div className="mt-2 flex items-center justify-center gap-1.5 text-[10px] font-mono text-zinc-500">
                  <Headphones className="w-3 h-3 text-[#DFFF00]" />
                  <span className="truncate max-w-[210px]">Voice: {selectedVoiceName}</span>
                </div>
              )}

              <div className="mt-4 rounded-2xl bg-[#141415] border border-[#242424] p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#DFFF00]">
                    Resume-Aware Context
                  </span>
                  <VoiceWaveform active={aiState === 'speaking' || aiState === 'listening'} />
                </div>
                <textarea
                  rows={3}
                  value={customResumeContext}
                  onChange={(e) => setCustomResumeContext(e.target.value)}
                  className="w-full bg-transparent text-xs text-zinc-300 leading-relaxed focus:outline-none resize-none"
                  aria-label="Editable resume context"
                />
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={interviewComplete}
                onClick={() =>
                  setUserInput(
                    currentRole.sampleAnswers[
                      Math.min(turnIndex, currentRole.sampleAnswers.length - 1)
                    ]
                  )
                }
                className="py-2.5 px-3 rounded-xl bg-[#171718] hover:bg-[#202022] disabled:opacity-40 border border-[#242424] text-xs font-medium text-zinc-200 transition-colors cursor-pointer"
              >
                Sample Answer
              </button>
              <button
                type="button"
                disabled={interviewComplete}
                onClick={handleMicToggle}
                className={`py-2.5 px-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-40 ${
                  aiState === 'listening'
                    ? 'bg-rose-500/20 border-rose-500/50 text-rose-300 animate-pulse'
                    : 'bg-[#DFFF00]/10 hover:bg-[#DFFF00]/20 border-[#DFFF00]/35 text-[#DFFF00]'
                }`}
              >
                {aiState === 'listening' ? (
                  <>
                    <MicOff className="w-3.5 h-3.5" />
                    Stop Mic
                  </>
                ) : (
                  <>
                    <Mic className="w-3.5 h-3.5" />
                    Speak Answer
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Center: Multi-Turn Conversational Transcript */}
          <div
            className={`lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[#242424] flex flex-col ${
              isFullScreen ? 'h-[500px] sm:h-[540px]' : 'h-[440px] sm:h-[470px]'
            }`}
          >
            <div
              ref={chatScrollRef}
              className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4 scroll-smooth"
            >
              {messages.map((m) => {
                const isAi = m.role === 'ai';
                return (
                  <div
                    key={m.id}
                    className={`flex flex-col animate-fade-up ${isAi ? 'items-start' : 'items-end'}`}
                  >
                    <span className="text-[11px] text-zinc-500 mb-1 px-1">
                      {isAi ? 'SyncRuit AI Interviewer' : 'Candidate Response'}
                    </span>
                    <div
                      className={`max-w-[92%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                        isAi
                          ? 'bg-[#161618] border border-[#242424] text-zinc-100 rounded-tl-sm'
                          : 'bg-[#DFFF00] text-[#090909] font-medium rounded-tr-sm'
                      }`}
                    >
                      {m.text || (
                        <span className="inline-flex gap-1 py-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#DFFF00] animate-bounce" />
                          <span className="w-1.5 h-1.5 rounded-full bg-[#DFFF00] animate-bounce [animation-delay:0.15s]" />
                          <span className="w-1.5 h-1.5 rounded-full bg-[#DFFF00] animate-bounce [animation-delay:0.3s]" />
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}

              {aiState === 'thinking' && (
                <div className="flex items-center gap-2 text-xs text-[#DFFF00] px-1">
                  <Brain className="w-3.5 h-3.5 animate-pulse" />
                  <span>Synthesising context-aware follow-up &amp; structured rubric brief...</span>
                </div>
              )}
            </div>

            {/* Voice & Text Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendAnswer(userInput);
              }}
              className="p-4 border-t border-[#242424] bg-[#0B0B0C]"
            >
              {interviewComplete ? (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#151517] border border-[#DFFF00]/40 px-4 py-3">
                  <span className="text-xs font-medium text-[#DFFF00]">
                    Interview Complete · Structured Scorecard Ready
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSwitchTrack(roleTrack, interviewStyle)}
                    className="px-3.5 py-1.5 rounded-full bg-[#DFFF00] text-[#090909] text-xs font-semibold cursor-pointer"
                  >
                    Start New Round
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2 rounded-2xl bg-[#151517] border border-[#242424] focus-within:border-[#DFFF00]/60 px-3 py-2 transition-colors">
                  <button
                    type="button"
                    onClick={handleMicToggle}
                    className={`p-2 rounded-xl transition-all shrink-0 cursor-pointer ${
                      aiState === 'listening'
                        ? 'bg-rose-500/20 text-rose-400 animate-pulse'
                        : 'text-zinc-400 hover:text-[#DFFF00] hover:bg-[#1F1F22]'
                    }`}
                    title="Speak using microphone"
                  >
                    {aiState === 'listening' ? (
                      <MicOff className="w-4 h-4" />
                    ) : (
                      <Mic className="w-4 h-4" />
                    )}
                  </button>
                  <input
                    ref={inputRef}
                    type="text"
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    placeholder="Type your response or tap the mic..."
                    className="flex-1 bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none min-w-0"
                  />
                  <button
                    type="submit"
                    disabled={!userInput.trim() || aiState === 'thinking' || aiState === 'speaking'}
                    className="p-2 rounded-xl bg-[#DFFF00] hover:bg-[#ecff4d] disabled:opacity-30 text-[#090909] transition-all shrink-0 cursor-pointer"
                    aria-label="Send response"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              )}
            </form>
          </div>

          {/* Right: Live Structured Evaluation Report & Copyable Brief */}
          <div className="lg:col-span-3 p-5 sm:p-6 flex flex-col justify-between bg-[#111112]">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white">Structured Report</span>
                <span className="text-[10px] font-mono text-[#090909] bg-[#DFFF00] px-2 py-0.5 rounded-full font-semibold">
                  LIVE
                </span>
              </div>

              <div className="space-y-2.5">
                <div className="rounded-xl bg-[#161618] border border-[#242424] p-3">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                    Communication
                  </div>
                  <div className="text-xs font-medium text-zinc-100 mt-1">{report.clarity}</div>
                </div>
                <div className="rounded-xl bg-[#161618] border border-[#242424] p-3">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                    Role Depth
                  </div>
                  <div className="text-xs font-medium text-zinc-100 mt-1">{report.depth}</div>
                </div>
                <div className="rounded-xl bg-[#161618] border border-[#242424] p-3">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                    Rubric Status
                  </div>
                  <div className="text-xs font-medium text-[#DFFF00] mt-1">{report.alignment}</div>
                </div>
              </div>

              {/* Live Competency Bars once candidate answers */}
              {report.scoreSnapshot.technical > 0 && (
                <div className="space-y-2 pt-1 animate-fade-up">
                  {[
                    { k: 'Technical Signal', v: report.scoreSnapshot.technical },
                    { k: 'Communication', v: report.scoreSnapshot.communication },
                    { k: 'Role Criteria Fit', v: report.scoreSnapshot.roleFit },
                  ].map((bar) => (
                    <div key={bar.k}>
                      <div className="flex items-center justify-between text-[11px] text-zinc-400 mb-1">
                        <span>{bar.k}</span>
                        <span className="font-mono text-[#DFFF00]">{bar.v}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-[#1C1C1F] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#DFFF00] transition-all duration-500"
                          style={{ width: `${bar.v}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 mb-2">
                  Extracted Evidence Tags
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {report.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 rounded-lg bg-[#18181A] border border-[#242424] text-[10px] font-mono text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-[#242424] space-y-2.5">
              <button
                type="button"
                onClick={() =>
                  copyToClipboard(
                    JSON.stringify(
                      {
                        role: currentRole.label,
                        style: interviewStyle,
                        rubricSummary: report,
                        transcriptTurns: messages.length,
                      },
                      null,
                      2
                    ),
                    'Structured Evaluation JSON'
                  )
                }
                className="w-full py-2 px-3 rounded-xl bg-[#18181A] hover:bg-[#222226] border border-[#242424] text-xs font-medium text-zinc-200 flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
              >
                <Copy className="w-3.5 h-3.5 text-[#DFFF00]" />
                Copy Structured Brief
              </button>
              <p className="text-[11px] text-zinc-500 leading-relaxed">
                Formatted for human hiring manager review alongside full transcript citations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // ============================================================================
  // RENDER ACTIVE WORKSPACE VIEW (SWITCH-CASE MULTI-SURFACE ARCHITECTURE)
  // ============================================================================

  const renderWorkspaceContent = () => {
    switch (activeWorkspace) {
      // ----------------------------------------------------------------------
      // WORKSPACE 2: ENTERPRISE COMMAND (SCALED INTERACTIVE ATS COCKPIT)
      // ----------------------------------------------------------------------
      case 'command':
        return (
          <section className="py-10 sm:py-14 animate-fade-up">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
              {/* Top Cockpit Header */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#242424]">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#DFFF00]">
                    <Activity className="w-3.5 h-3.5" />
                    Enterprise Command · Live Recruitment Operations
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-semibold text-white mt-1.5">
                    Multi-Requisition Pipeline &amp; Human-Reviewed Shortlisting
                  </h1>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setBlindReview(!blindReview)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                      blindReview
                        ? 'bg-[#DFFF00]/15 border-[#DFFF00]/50 text-[#DFFF00]'
                        : 'bg-[#141415] border-[#242424] text-zinc-300 hover:text-white'
                    }`}
                  >
                    {blindReview ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    {blindReview ? 'Blind Review Active' : 'Blind Review Off'}
                  </button>

                  <button
                    type="button"
                    onClick={runBatchAiScreen}
                    disabled={batchScreening}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#DFFF00] hover:bg-[#ecff4d] disabled:opacity-60 text-[#090909] text-xs font-semibold transition-all cursor-pointer shadow-[0_0_24px_rgba(223,255,0,0.22)]"
                  >
                    <Sparkles className={`w-3.5 h-3.5 ${batchScreening ? 'animate-spin' : ''}`} />
                    {batchScreening ? 'Screening Queued...' : 'Run AI Batch Screen'}
                  </button>
                </div>
              </div>

              {/* Requisition Selector Tabs */}
              <div className="grid sm:grid-cols-3 gap-3">
                {REQUISITIONS.map((req) => {
                  const active = req.id === selectedReqId;
                  const count = candidates.filter((c) => c.reqId === req.id).length;
                  return (
                    <button
                      key={req.id}
                      type="button"
                      onClick={() => {
                        setSelectedReqId(req.id);
                        setStageFilter('ALL');
                        const first = candidates.find((c) => c.reqId === req.id);
                        if (first) setSelectedCandidateId(first.id);
                      }}
                      className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                        active
                          ? 'bg-[#151517] border-[#DFFF00]/60 shadow-[0_8px_30px_-14px_rgba(223,255,0,0.35)]'
                          : 'bg-[#111112] border-[#242424] hover:border-zinc-600'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                          {req.department}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                            active
                              ? 'bg-[#DFFF00] text-[#090909]'
                              : 'bg-[#1B1B1E] text-zinc-300'
                          }`}
                        >
                          {count} Active
                        </span>
                      </div>
                      <div className="text-sm font-semibold text-white mt-1">{req.title}</div>
                      <div className="text-[11px] text-zinc-400 mt-0.5">{req.location}</div>
                    </button>
                  );
                })}
              </div>

              {/* Filter, Search & View Toggle Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#111112] border border-[#242424] p-3">
                <div className="flex flex-wrap items-center gap-2 flex-1 min-w-[220px]">
                  <div className="relative flex-1 max-w-xs">
                    <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Filter candidates or skills..."
                      className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-[#0B0B0C] border border-[#242424] focus:border-[#DFFF00]/50 text-xs text-white placeholder:text-zinc-500 focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {['ALL', ...PIPELINE_STAGES].map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setStageFilter(st)}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors cursor-pointer ${
                          stageFilter === st
                            ? 'bg-white text-[#090909] border-white font-semibold'
                            : 'bg-[#171718] text-zinc-400 border-[#242424] hover:text-white'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center p-0.5 rounded-xl bg-[#090909] border border-[#242424]">
                  <button
                    type="button"
                    onClick={() => setCommandView('board')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                      commandView === 'board'
                        ? 'bg-[#DFFF00] text-[#090909] font-semibold'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                    Board
                  </button>
                  <button
                    type="button"
                    onClick={() => setCommandView('table')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                      commandView === 'table'
                        ? 'bg-[#DFFF00] text-[#090909] font-semibold'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    <List className="w-3.5 h-3.5" />
                    Matrix
                  </button>
                </div>
              </div>

              {/* Main Split Cockpit: Pipeline View (Left 7) + Deep Candidate Inspector (Right 5) */}
              <div className="grid lg:grid-cols-12 gap-6 items-start">
                {/* Pipeline Board or Calibration Table */}
                <div className="lg:col-span-7 space-y-4">
                  {commandView === 'board' ? (
                    <div className="grid sm:grid-cols-2 gap-4">
                      {PIPELINE_STAGES.map((stageName) => {
                        const stageCards = filteredCandidates.filter((c) => c.stage === stageName);
                        return (
                          <div
                            key={stageName}
                            className="rounded-2xl bg-[#101011] border border-[#242424] p-4 space-y-3 min-h-[210px]"
                          >
                            <div className="flex items-center justify-between pb-2 border-b border-[#242424]">
                              <span className="text-xs font-semibold text-white">{stageName}</span>
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#18181A] text-[#DFFF00] border border-[#242424]">
                                {stageCards.length}
                              </span>
                            </div>

                            {stageCards.length === 0 ? (
                              <div className="text-xs text-zinc-600 py-8 text-center">
                                No profiles in {stageName}
                              </div>
                            ) : (
                              stageCards.map((cand) => {
                                const isSelected = cand.id === activeCandidate?.id;
                                return (
                                  <div
                                    key={cand.id}
                                    onClick={() => setSelectedCandidateId(cand.id)}
                                    className={`p-3.5 rounded-xl border transition-all cursor-pointer space-y-2 ${
                                      isSelected
                                        ? 'bg-[#171719] border-[#DFFF00]/65'
                                        : 'bg-[#141415] border-[#242424] hover:border-zinc-600'
                                    }`}
                                  >
                                    <div className="flex items-start justify-between gap-2">
                                      <div>
                                        <div className="text-xs font-semibold text-white">
                                          {blindReview ? cand.maskedName : cand.realName}
                                        </div>
                                        <div className="text-[11px] text-zinc-400 mt-0.5 line-clamp-1">
                                          {cand.headline}
                                        </div>
                                      </div>
                                      <span className="text-[11px] font-mono font-semibold text-[#DFFF00]">
                                        {computeWeightedScore(cand)}%
                                      </span>
                                    </div>
                                    <div className="flex items-center justify-between pt-1">
                                      <span className="text-[10px] font-mono text-zinc-500">
                                        {cand.id}
                                      </span>
                                      <span
                                        className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                                          cand.humanApproved
                                            ? 'bg-[#DFFF00]/15 text-[#DFFF00] border border-[#DFFF00]/35'
                                            : 'bg-[#1D1D20] text-zinc-400'
                                        }`}
                                      >
                                        {cand.humanApproved ? 'Human Approved' : 'Needs Review'}
                                      </span>
                                    </div>
                                  </div>
                                );
                              })
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="rounded-2xl bg-[#111112] border border-[#242424] overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-[#151517] border-b border-[#242424] text-zinc-400 font-mono uppercase text-[10px]">
                            <tr>
                              <th className="px-4 py-3">Candidate</th>
                              <th className="px-4 py-3">Stage</th>
                              <th className="px-4 py-3">Weighted Fit</th>
                              <th className="px-4 py-3">Human Gate</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#242424]">
                            {filteredCandidates.map((cand) => (
                              <tr
                                key={cand.id}
                                onClick={() => setSelectedCandidateId(cand.id)}
                                className={`cursor-pointer transition-colors ${
                                  cand.id === activeCandidate?.id
                                    ? 'bg-[#18181B]'
                                    : 'hover:bg-[#141416]'
                                }`}
                              >
                                <td className="px-4 py-3.5">
                                  <div className="font-semibold text-white">
                                    {blindReview ? cand.maskedName : cand.realName}
                                  </div>
                                  <div className="text-[11px] text-zinc-500">{cand.headline}</div>
                                </td>
                                <td className="px-4 py-3.5">
                                  <span className="px-2.5 py-1 rounded-full bg-[#19191C] border border-[#242424] text-zinc-200">
                                    {cand.stage}
                                  </span>
                                </td>
                                <td className="px-4 py-3.5 font-mono font-semibold text-[#DFFF00]">
                                  {computeWeightedScore(cand)}%
                                </td>
                                <td className="px-4 py-3.5">
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      toggleHumanApproval(cand.id);
                                    }}
                                    className={`px-2.5 py-1 rounded-full text-[11px] font-semibold cursor-pointer ${
                                      cand.humanApproved
                                        ? 'bg-[#DFFF00] text-[#090909]'
                                        : 'bg-[#1B1B1E] text-zinc-300 border border-[#242424]'
                                    }`}
                                  >
                                    {cand.humanApproved ? 'Approved' : 'Review'}
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* Active Role Rubric Criteria Bar */}
                  <div className="rounded-2xl bg-[#111112] border border-[#242424] p-4 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-white">
                        Predefined Rubric · {activeReq.title}
                      </span>
                      <span className="text-[10px] font-mono text-[#DFFF00]">
                        CONSISTENT CRITERIA
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {activeReq.rubricCriteria.map((crit) => (
                        <span
                          key={crit}
                          className="px-3 py-1 rounded-full bg-[#171719] border border-[#242424] text-xs text-zinc-300"
                        >
                          {crit}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Deep Candidate Evaluation Inspector */}
                {activeCandidate && (
                  <div className="lg:col-span-5 rounded-3xl bg-[#111112] border border-[#242424] p-6 space-y-5 lg:sticky lg:top-24">
                    <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#242424]">
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#DFFF00]">
                          {activeCandidate.id} · {activeCandidate.stage}
                        </span>
                        <h2 className="text-xl font-semibold text-white mt-0.5">
                          {blindReview ? activeCandidate.maskedName : activeCandidate.realName}
                        </h2>
                        <p className="text-xs text-zinc-400 mt-1">{activeCandidate.headline}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-2xl font-mono font-semibold text-[#DFFF00]">
                          {computeWeightedScore(activeCandidate)}%
                        </div>
                        <div className="text-[10px] text-zinc-500">Rubric Fit</div>
                      </div>
                    </div>

                    <CompetencyRadar
                      competencies={activeCandidate.competencies}
                      compareCompetencies={compareCandidate?.competencies}
                      isLight={isLight}
                    />

                    {/* Timestamped Transcript Citations */}
                    <div className="space-y-2.5">
                      <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                        Verified Interview Evidence
                      </div>
                      {activeCandidate.transcriptExcerpts.map((ex, i) => (
                        <div
                          key={i}
                          className="rounded-2xl bg-[#161618] border border-[#242424] p-3.5 space-y-1.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] font-mono text-[#DFFF00]">{ex.tag}</span>
                            <span className="text-[10px] text-zinc-500">Transcript Linked</span>
                          </div>
                          <div className="text-xs font-medium text-zinc-200">{ex.q}</div>
                          <div className="text-xs text-zinc-400 leading-relaxed">“{ex.a}”</div>
                        </div>
                      ))}
                    </div>

                    {/* Human-in-the-Loop Controls */}
                    <div className="pt-2 border-t border-[#242424] grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => toggleHumanApproval(activeCandidate.id)}
                        className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                          activeCandidate.humanApproved
                            ? 'bg-[#DFFF00]/15 border-[#DFFF00]/50 text-[#DFFF00]'
                            : 'bg-[#18181A] border-[#242424] text-zinc-200 hover:border-zinc-500'
                        }`}
                      >
                        <UserCheck className="w-3.5 h-3.5" />
                        {activeCandidate.humanApproved ? 'Human Approved' : 'Approve Profile'}
                      </button>

                      {activeCandidate.stage === 'Offer Stage' ? (
                        <button
                          type="button"
                          onClick={() => setOfferModalCandidate(activeCandidate)}
                          className="py-2.5 px-3 rounded-xl bg-[#DFFF00] hover:bg-[#ecff4d] text-[#090909] text-xs font-semibold cursor-pointer flex items-center justify-center gap-1.5"
                        >
                          <FileSignature className="w-3.5 h-3.5" />
                          Offer Draft
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => advanceCandidateStage(activeCandidate.id)}
                          className="py-2.5 px-3 rounded-xl bg-[#DFFF00] hover:bg-[#ecff4d] text-[#090909] text-xs font-semibold cursor-pointer flex items-center justify-center gap-1.5"
                        >
                          Advance Stage
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
        );

      // ----------------------------------------------------------------------
      // WORKSPACE 3: FULL-SCREEN AI INTERVIEW STUDIO
      // ----------------------------------------------------------------------
      case 'studio':
        return (
          <section className="py-10 sm:py-14 animate-fade-up">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#DFFF00]">
                    <Radio className="w-3.5 h-3.5 animate-pulse" />
                    Dedicated Voice &amp; Text Interview Studio
                  </div>
                  <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white">
                    Live Multi-Turn AI Interview Engine
                  </h1>
                  <p className="text-sm text-zinc-400 max-w-2xl">
                    Complete a 3-turn conversational interview using your microphone or keyboard.
                    Edit the resume context directly on the left, switch between Enterprise
                    Evaluator and Candidate Coach modes, and export the structured brief.
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => switchWorkspace('overview', '#resume-lab')}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#151517] hover:bg-[#1E1E21] border border-[#242424] text-xs font-medium text-zinc-200 cursor-pointer"
                  >
                    <FileSearch className="w-3.5 h-3.5 text-[#DFFF00]" />
                    Load Custom Resume
                  </button>
                  <button
                    type="button"
                    onClick={() => switchWorkspace('command')}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#DFFF00] text-[#090909] text-xs font-semibold cursor-pointer"
                  >
                    View Recruiter Cockpit
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {renderInterviewStudioPanel(true)}
            </div>
          </section>
        );

      // ----------------------------------------------------------------------
      // WORKSPACE 4: DEVELOPER API, WEBHOOKS & ENTERPRISE GOVERNANCE HUB
      // ----------------------------------------------------------------------
      case 'developers':
        return (
          <section className="py-10 sm:py-14 animate-fade-up">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              <div className="space-y-2 max-w-3xl">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#DFFF00]">
                  <Terminal className="w-3.5 h-3.5" />
                  Developer Platform &amp; Enterprise Security
                </div>
                <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white">
                  Built for Clean Integration &amp; Strict Governance
                </h1>
                <p className="text-sm sm:text-base text-zinc-400">
                  Simulate real-time signed webhook deliveries, inspect SDK code snippets, and
                  review role-based access controls and data retention configurations.
                </p>
              </div>

              {/* Interactive Webhook & SDK Playground */}
              <div className="grid lg:grid-cols-12 gap-6">
                <div className="lg:col-span-5 rounded-3xl bg-[#111112] border border-[#242424] p-6 space-y-5">
                  <div className="flex items-center justify-between">
                    <h2 className="text-base font-semibold text-white">Webhook Event Stream</h2>
                    <span className="text-[10px] font-mono text-[#DFFF00] px-2 py-0.5 rounded-full bg-[#DFFF00]/10 border border-[#DFFF00]/30">
                      HMAC-SHA256
                    </span>
                  </div>

                  <div className="space-y-2">
                    {Object.values(WEBHOOK_EVENTS).map((evt) => (
                      <button
                        key={evt.label}
                        type="button"
                        onClick={() => setSelectedEvent(evt.label)}
                        className={`w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                          selectedEvent === evt.label
                            ? 'bg-[#171719] border-[#DFFF00]/60'
                            : 'bg-[#131315] border-[#242424] hover:border-zinc-600'
                        }`}
                      >
                        <div className="text-xs font-mono font-semibold text-[#DFFF00]">
                          {evt.label}
                        </div>
                        <div className="text-[11px] text-zinc-400 mt-1 leading-snug">
                          {evt.desc}
                        </div>
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={triggerWebhookTest}
                    className="w-full py-3 rounded-full bg-[#DFFF00] hover:bg-[#ecff4d] text-[#090909] text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  >
                    <Webhook className="w-4 h-4" />
                    Send Test Webhook Delivery
                  </button>

                  {webhookLog.length > 0 && (
                    <div className="space-y-2 pt-2 border-t border-[#242424]">
                      <div className="text-[10px] font-mono uppercase text-zinc-500">
                        Recent Deliveries
                      </div>
                      {webhookLog.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between text-[11px] font-mono px-3 py-2 rounded-xl bg-[#0B0B0C] border border-[#242424]"
                        >
                          <span className="text-zinc-200">{item.event}</span>
                          <span className="text-[#DFFF00]">
                            {item.status} · {item.latency}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right: Live Payload + Multi-Language SDK Inspector */}
                <div className="lg:col-span-7 space-y-5">
                  <div className="rounded-3xl bg-[#111112] border border-[#242424] overflow-hidden">
                    <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 border-b border-[#242424] bg-[#151517]">
                      <div className="flex items-center gap-1.5">
                        {[
                          { id: 'node', label: 'Node.js SDK' },
                          { id: 'python', label: 'Python SDK' },
                          { id: 'curl', label: 'cURL REST' },
                        ].map((tab) => (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setCodeLang(tab.id)}
                            className={`px-3 py-1 rounded-full text-xs font-medium cursor-pointer ${
                              codeLang === tab.id
                                ? 'bg-[#DFFF00] text-[#090909] font-semibold'
                                : 'text-zinc-400 hover:text-white'
                            }`}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => copyToClipboard(getApiSnippet(), 'SDK Snippet')}
                        className="inline-flex items-center gap-1.5 text-xs text-zinc-300 hover:text-[#DFFF00] cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        Copy
                      </button>
                    </div>
                    <pre className="p-5 text-xs font-mono text-zinc-200 overflow-x-auto leading-relaxed bg-[#0B0B0C]">
                      <code>{getApiSnippet()}</code>
                    </pre>
                  </div>

                  <div className="rounded-3xl bg-[#111112] border border-[#242424] overflow-hidden">
                    <div className="flex items-center justify-between px-5 py-3 border-b border-[#242424] bg-[#151517]">
                      <span className="text-xs font-mono text-zinc-300">
                        Event Payload · {selectedEvent}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          copyToClipboard(
                            JSON.stringify(WEBHOOK_EVENTS[selectedEvent].payload, null, 2),
                            'Webhook JSON'
                          )
                        }
                        className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-[#DFFF00] cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        JSON
                      </button>
                    </div>
                    <pre className="p-5 text-xs font-mono text-[#DFFF00]/90 overflow-x-auto leading-relaxed bg-[#0B0B0C]">
                      <code>{JSON.stringify(WEBHOOK_EVENTS[selectedEvent].payload, null, 2)}</code>
                    </pre>
                  </div>
                </div>
              </div>

              {/* Enterprise RBAC Permission Matrix & Data Retention Simulator */}
              <div className="rounded-3xl bg-[#111112] border border-[#242424] p-6 sm:p-8 space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase text-[#DFFF00]">
                      <ShieldCheck className="w-4 h-4" />
                      Role-Based Access Governance &amp; Retention
                    </div>
                    <h2 className="text-xl font-semibold text-white mt-1">
                      Granular Workspace Permissions
                    </h2>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs text-zinc-400">Retention Policy:</span>
                    {['30 Days', '90 Days', '180 Days', 'Custom'].map((win) => (
                      <button
                        key={win}
                        type="button"
                        onClick={() => {
                          setRetentionWindow(win);
                          notify(`Auto-purge retention preview set to ${win}`);
                        }}
                        className={`px-3 py-1 rounded-full text-xs font-medium border cursor-pointer ${
                          retentionWindow === win
                            ? 'bg-[#DFFF00] text-[#090909] border-[#DFFF00] font-semibold'
                            : 'bg-[#171719] text-zinc-300 border-[#242424]'
                        }`}
                      >
                        {win}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-[#242424] text-zinc-400 font-mono uppercase text-[10px]">
                      <tr>
                        <th className="py-3 pr-4">Workspace Role</th>
                        <th className="py-3 px-3 text-center">Edit Rubrics</th>
                        <th className="py-3 px-3 text-center">View Transcripts</th>
                        <th className="py-3 px-3 text-center">Blind Override</th>
                        <th className="py-3 px-3 text-center">Approve Shortlist</th>
                        <th className="py-3 pl-3 text-center">API &amp; Retention</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#242424]">
                      {RBAC_ROLES.map((row) => (
                        <tr key={row.role}>
                          <td className="py-3.5 pr-4 font-semibold text-white">{row.role}</td>
                          {Object.values(row.permissions).map((allowed, idx) => (
                            <td key={idx} className="py-3.5 px-3 text-center">
                              {allowed ? (
                                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#DFFF00]/15 text-[#DFFF00]">
                                  <Check className="w-3.5 h-3.5" />
                                </span>
                              ) : (
                                <span className="text-zinc-600">—</span>
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="text-xs text-zinc-400 pt-2 border-t border-[#242424] flex flex-wrap items-center justify-between gap-2">
                  <span>
                    Active Policy Preview: Candidate transcripts &amp; audio artifacts auto-purge after{' '}
                    <strong className="text-[#DFFF00]">{retentionWindow}</strong> with verified
                    deletion logs.
                  </span>
                  <span className="font-mono text-[11px] text-zinc-500">
                    TENANT-ISOLATED · ENCRYPTED AT REST
                  </span>
                </div>
              </div>
            </div>
          </section>
        );

      // ----------------------------------------------------------------------
      // WORKSPACE 5: COMPANY PAGE (MISSION, PRINCIPLES, TEAM, HUBS & CAREERS)
      // ----------------------------------------------------------------------
      case 'company':
        return (
          <section className="py-12 sm:py-16 animate-fade-up">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
              {/* Company Hero & Mission */}
              <div className="grid lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-5">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#131314] border border-[#242424] text-xs font-mono uppercase tracking-widest text-[#DFFF00]">
                    <Compass className="w-3.5 h-3.5" />
                    About SyncRuit
                  </div>
                  <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.06]">
                    Building Human-Reviewed
                    <br />
                    <span className="text-[#DFFF00]">Hiring Intelligence.</span>
                  </h1>
                  <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-2xl">
                    SyncRuit exists to replace exhausting, inconsistent recruitment bottlenecks with
                    structured clarity. We combine real-time conversational speech AI, resume-aware
                    rubric analysis, and strict human oversight so great teams and great candidates
                    find each other faster and more fairly.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setDemoDone(false);
                        setDemoOpen(true);
                      }}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#DFFF00] hover:bg-[#ecff4d] text-[#090909] text-xs font-semibold cursor-pointer"
                    >
                      Connect With Leadership
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const el = document.querySelector('#company-careers');
                        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#141415] hover:bg-[#1E1E20] border border-[#242424] text-xs font-medium text-white cursor-pointer"
                    >
                      Explore Open Roles
                    </button>
                  </div>
                </div>

                {/* Company Snapshot Panel */}
                <div className="lg:col-span-5 rounded-3xl bg-[#111112] border border-[#242424] p-6 sm:p-7 space-y-4">
                  <div className="flex items-center justify-between border-b border-[#242424] pb-4">
                    <div>
                      <div className="text-[10px] font-mono uppercase tracking-wider text-[#DFFF00]">
                        Company Charter
                      </div>
                      <div className="text-base font-semibold text-white mt-0.5">
                        SyncRuit Technologies
                      </div>
                    </div>
                    <Award className="w-5 h-5 text-[#DFFF00]" />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { k: 'Headquarters', v: 'Bengaluru, India' },
                      { k: 'Global Presence', v: '3 Engineering Hubs' },
                      { k: 'Core Focus', v: 'Enterprise Hiring AI' },
                      { k: 'AI Governance', v: '100% Human-Reviewed' },
                    ].map((stat) => (
                      <div
                        key={stat.k}
                        className="rounded-2xl bg-[#161618] border border-[#242424] p-3.5"
                      >
                        <div className="text-[10px] font-mono uppercase text-zinc-500">
                          {stat.k}
                        </div>
                        <div className="text-xs sm:text-sm font-semibold text-white mt-1">
                          {stat.v}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Core Operating Principles */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="text-xs font-mono uppercase tracking-widest text-[#DFFF00]">
                    Operating Principles
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-semibold text-white">
                    How We Design Responsible Hiring Systems
                  </h2>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {COMPANY_PRINCIPLES.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="rounded-3xl bg-[#111112] border border-[#242424] hover:border-[#DFFF00]/45 p-6 transition-all"
                      >
                        <div className="w-10 h-10 rounded-2xl bg-[#DFFF00]/10 border border-[#DFFF00]/25 flex items-center justify-center mb-4">
                          <Icon className="w-5 h-5 text-[#DFFF00]" />
                        </div>
                        <h3 className="text-base font-semibold text-white">{item.title}</h3>
                        <p className="text-xs sm:text-sm text-zinc-400 mt-2 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Engineering Journey Milestones */}
              <div className="rounded-3xl bg-[#111112] border border-[#242424] p-6 sm:p-10 space-y-6">
                <div className="space-y-1">
                  <div className="text-xs font-mono uppercase tracking-widest text-[#DFFF00]">
                    Our Journey
                  </div>
                  <h2 className="text-2xl font-semibold text-white">Platform Evolution</h2>
                </div>
                <div className="grid md:grid-cols-3 gap-6">
                  {COMPANY_MILESTONES.map((m) => (
                    <div
                      key={m.year}
                      className="rounded-2xl bg-[#161618] border border-[#242424] p-5 space-y-2.5"
                    >
                      <span className="inline-block px-3 py-1 rounded-full bg-[#DFFF00] text-[#090909] text-xs font-mono font-bold">
                        {m.year}
                      </span>
                      <h3 className="text-base font-semibold text-white pt-1">{m.title}</h3>
                      <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{m.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Leadership Team */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="text-xs font-mono uppercase tracking-widest text-[#DFFF00]">
                    Leadership &amp; Builders
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-semibold text-white">
                    The Team Behind SyncRuit
                  </h2>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {COMPANY_LEADERSHIP.map((member) => (
                    <div
                      key={member.name}
                      className="rounded-3xl bg-[#111112] border border-[#242424] p-6 space-y-4"
                    >
                      <div className="w-12 h-12 rounded-2xl bg-[#DFFF00] text-[#090909] font-mono font-bold text-sm flex items-center justify-center">
                        {member.initials}
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-white">{member.name}</h3>
                        <div className="text-xs text-[#DFFF00] mt-0.5">{member.role}</div>
                      </div>
                      <p className="text-xs text-zinc-400 leading-relaxed">{member.bio}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Global Hubs + Open Roles at SyncRuit */}
              <div className="grid lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-5 rounded-3xl bg-[#111112] border border-[#242424] p-6 sm:p-7 space-y-4">
                  <div className="text-xs font-mono uppercase tracking-widest text-[#DFFF00]">
                    Global Hubs
                  </div>
                  <h2 className="text-xl font-semibold text-white">Where We Build</h2>
                  <div className="space-y-3">
                    {COMPANY_HUBS.map((hub) => (
                      <div
                        key={hub.city}
                        className="rounded-2xl bg-[#161618] border border-[#242424] p-4 space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-white inline-flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-[#DFFF00]" />
                            {hub.city}
                          </span>
                          <span className="text-[10px] font-mono text-zinc-400">{hub.region}</span>
                        </div>
                        <div className="text-xs text-zinc-300">{hub.focus}</div>
                        <div className="text-[11px] text-zinc-500">{hub.address}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Careers Section */}
                <div
                  id="company-careers"
                  className="lg:col-span-7 rounded-3xl bg-[#111112] border border-[#242424] p-6 sm:p-7 space-y-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="text-xs font-mono uppercase tracking-widest text-[#DFFF00]">
                        Careers at SyncRuit
                      </div>
                      <h2 className="text-xl font-semibold text-white mt-1">
                        Open Roles — Try Our Own AI Interview
                      </h2>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#DFFF00]/15 border border-[#DFFF00]/35 text-[11px] font-mono text-[#DFFF00]">
                      {COMPANY_OPEN_ROLES.length} Open Roles
                    </span>
                  </div>

                  <div className="space-y-3">
                    {COMPANY_OPEN_ROLES.map((job) => (
                      <div
                        key={job.id}
                        className="rounded-2xl bg-[#161618] border border-[#242424] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div>
                          <div className="text-[10px] font-mono text-zinc-500">
                            {job.id} · {job.team}
                          </div>
                          <div className="text-sm font-semibold text-white mt-0.5">{job.title}</div>
                          <div className="text-xs text-zinc-400 mt-0.5">{job.location}</div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            handleSwitchTrack(
                              job.track,
                              'balanced',
                              `Applying for ${job.title} at SyncRuit (${job.location}).`
                            );
                            switchWorkspace('studio');
                            notify(`Loaded AI interview preview for ${job.title}`);
                          }}
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#DFFF00] hover:bg-[#ecff4d] text-[#090909] text-xs font-semibold shrink-0 cursor-pointer"
                        >
                          Interview with AI
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        );

      // ----------------------------------------------------------------------
      // WORKSPACE 1: FLAGSHIP PLATFORM OVERVIEW (SCALED MARKETING + LIVE LABS)
      // ----------------------------------------------------------------------
      case 'overview':
      default:
        return (
          <>
            {/* 01 · HERO SECTION (FLAGSHIP SPATIAL CANVAS + LIVE VOICE & PIPELINE) */}
            <section className="pt-12 pb-16 sm:pt-18 sm:pb-24">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                  {/* Left Narrative Column */}
                  <div className="lg:col-span-6 space-y-6">
                    <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#131313] border border-[#242424] text-xs font-medium text-zinc-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#DFFF00] animate-pulse shadow-[0_0_8px_#DFFF00]" />
                      <span>Built for modern talent teams · Interactive Platform Suite</span>
                    </div>

                    <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-semibold tracking-tight text-white leading-[1.04]">
                      Hiring, Reimagined
                      <br />
                      by{' '}
                      <span
                        className="text-[#DFFF00]"
                        style={{ textShadow: '0 0 38px rgba(223,255,0,0.22)' }}
                      >
                        Intelligence.
                      </span>
                    </h1>

                    <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-xl">
                      From application to offer letter, automate every stage of recruitment with
                      intelligent, human-reviewed AI—now accessible live across four integrated
                      workspaces.
                    </p>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          setDemoDone(false);
                          setDemoOpen(true);
                        }}
                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#DFFF00] hover:bg-[#ecff4d] text-[#090909] text-sm font-semibold transition-all cursor-pointer shadow-[0_0_34px_rgba(223,255,0,0.26)]"
                      >
                        Book a Demo
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => switchWorkspace('command')}
                        className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-[#141414] hover:bg-[#1C1C1C] border border-[#242424] hover:border-[#DFFF00]/50 text-sm font-medium text-white transition-all cursor-pointer"
                      >
                        <LayoutGrid className="w-4 h-4 text-[#DFFF00]" />
                        Launch Live ATS Cockpit
                      </button>
                    </div>

                    {/* Quick Interactive Shortcuts */}
                    <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs text-zinc-400">
                      <button
                        type="button"
                        onClick={handleHeroVoiceSample}
                        className="inline-flex items-center gap-2 text-zinc-200 hover:text-[#DFFF00] transition-colors cursor-pointer"
                      >
                        <span className="w-6 h-6 rounded-full bg-[#DFFF00]/10 border border-[#DFFF00]/35 flex items-center justify-center">
                          <Volume2 className="w-3 h-3 text-[#DFFF00]" />
                        </span>
                        Hear AI Interviewer live
                      </button>

                      <span className="text-[#242424] hidden sm:inline">|</span>

                      <button
                        type="button"
                        onClick={() => switchWorkspace('studio')}
                        className="inline-flex items-center gap-1 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                      >
                        Try Full-Screen Voice Studio
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#DFFF00]" />
                      </button>
                    </div>
                  </div>

                  {/* Right Interactive Spatial Glass Console */}
                  <div id="hero-console" className="lg:col-span-6">
                    <div className="relative rounded-[28px] p-[1px] bg-gradient-to-b from-[#DFFF00]/40 via-[#242424] to-[#171717] shadow-[0_30px_95px_-20px_rgba(0,0,0,0.95)]">
                      <div className="rounded-[27px] bg-[#0F0F10]/95 backdrop-blur-2xl overflow-hidden">
                        {/* Console Top Bar */}
                        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-[#242424] bg-[#131314]">
                          <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#242424]" />
                            <span className="w-2.5 h-2.5 rounded-full bg-[#242424]" />
                            <span className="w-2.5 h-2.5 rounded-full bg-[#DFFF00]" />
                            <span className="ml-2 text-xs font-medium text-zinc-300">
                              SyncRuit Intelligence Console
                            </span>
                          </div>

                          <div className="flex items-center p-0.5 rounded-full bg-[#090909] border border-[#242424]">
                            <button
                              type="button"
                              onClick={() => setHeroMode('voice')}
                              className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                                heroMode === 'voice'
                                  ? 'bg-[#DFFF00] text-[#090909]'
                                  : 'text-zinc-400 hover:text-white'
                              }`}
                            >
                              Live AI Voice
                            </button>
                            <button
                              type="button"
                              onClick={() => setHeroMode('pipeline')}
                              className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                                heroMode === 'pipeline'
                                  ? 'bg-[#DFFF00] text-[#090909]'
                                  : 'text-zinc-400 hover:text-white'
                              }`}
                            >
                              Hiring Queue
                            </button>
                          </div>
                        </div>

                        {heroMode === 'voice' ? (
                          <div className="p-5 sm:p-6 space-y-4 animate-fade-up">
                            <LivingNeuralOrb
                              aiState={aiState}
                              compact
                              isLight={isLight}
                              onInteract={handleHeroVoiceSample}
                            />

                            <div className="rounded-2xl bg-[#141415] border border-[#242424] p-4 space-y-3">
                              <div className="flex items-center justify-between gap-2">
                                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#DFFF00]">
                                  <Radio className="w-3.5 h-3.5 animate-pulse" />
                                  Conversational AI Interviewer
                                </span>
                                <VoiceWaveform
                                  active={aiState === 'speaking' || aiState === 'listening'}
                                />
                              </div>
                              <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
                                “You led an event-driven ingestion refactor on your resume. How did
                                you keep retries idempotent when upstream traffic spiked?”
                              </p>
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                              <button
                                type="button"
                                onClick={handleHeroVoiceSample}
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#19191B] hover:bg-[#222225] border border-[#242424] text-xs font-medium text-white transition-colors cursor-pointer"
                              >
                                <Volume2 className="w-3.5 h-3.5 text-[#DFFF00]" />
                                Play Live Voice Intro
                              </button>
                              <button
                                type="button"
                                onClick={() => switchWorkspace('studio')}
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#DFFF00] hover:bg-[#ecff4d] text-[#090909] text-xs font-semibold transition-colors cursor-pointer"
                              >
                                Open Full Voice Studio
                                <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="p-5 sm:p-6 space-y-4 animate-fade-up">
                            <div className="flex items-center justify-between">
                              <div>
                                <div className="text-[10px] font-mono uppercase tracking-wider text-[#DFFF00]">
                                  Enterprise Pipeline
                                </div>
                                <h3 className="text-sm sm:text-base font-semibold text-white mt-0.5">
                                  Active Hiring Workflow · Structured Queue
                                </h3>
                              </div>
                              <button
                                type="button"
                                onClick={() => switchWorkspace('command')}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#DFFF00]/15 border border-[#DFFF00]/35 text-[11px] font-medium text-[#DFFF00] cursor-pointer"
                              >
                                Expand Cockpit
                                <ArrowUpRight className="w-3 h-3" />
                              </button>
                            </div>

                            <div className="space-y-2">
                              {candidates.slice(0, 3).map((row) => (
                                <div
                                  key={row.id}
                                  className="p-3.5 rounded-2xl border bg-[#121213] border-[#242424] hover:border-[#DFFF00]/45 transition-all"
                                >
                                  <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div>
                                      <div className="text-xs font-semibold text-white">
                                        {blindReview ? row.maskedName : row.realName}{' '}
                                        <span className="text-zinc-500 font-normal">
                                          · {row.stage}
                                        </span>
                                      </div>
                                      <div className="text-[11px] text-zinc-400 mt-0.5 line-clamp-1">
                                        {row.resumeSignal}
                                      </div>
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => toggleHumanApproval(row.id)}
                                      className={`px-2.5 py-1 rounded-full text-[10px] font-semibold border transition-all cursor-pointer shrink-0 ${
                                        row.humanApproved
                                          ? 'bg-[#DFFF00] text-[#090909] border-[#DFFF00]'
                                          : 'bg-[#090909] text-zinc-300 border-[#242424] hover:border-[#DFFF00]/50'
                                      }`}
                                    >
                                      {row.humanApproved ? 'Human Approved' : 'Approve'}
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>

                            <div className="pt-2 border-t border-[#242424] flex items-center justify-between text-[11px] text-zinc-400">
                              <span className="inline-flex items-center gap-1.5">
                                <UserCheck className="w-3.5 h-3.5 text-[#DFFF00]" />
                                Changes sync live with Enterprise Command
                              </span>
                              <button
                                type="button"
                                onClick={() => switchWorkspace('command')}
                                className="text-[#DFFF00] hover:underline font-medium cursor-pointer"
                              >
                                Full Pipeline →
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 02 · PLATFORM HIGHLIGHTS STRIP */}
            <section className="py-8 border-y border-[#242424]/80 bg-[#0D0D0E]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
                  {TRUST_HIGHLIGHTS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className="flex items-center gap-3 px-3.5 py-3 rounded-2xl bg-[#111112] border border-[#242424] hover:border-[#DFFF00]/40 transition-colors"
                      >
                        <div className="w-8 h-8 rounded-xl bg-[#DFFF00]/10 border border-[#DFFF00]/25 flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4 text-[#DFFF00]" />
                        </div>
                        <span className="text-xs font-medium text-zinc-200 leading-snug">
                          {item.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* 03 · THE PROBLEM + INTERACTIVE WORKFLOW CAPACITY ESTIMATOR */}
            <section className="py-20 sm:py-28">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl mb-12 space-y-3">
                  <div className="text-xs font-mono uppercase tracking-widest text-[#DFFF00]">
                    03 · The Problem With Traditional Hiring
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                    Outdated hiring processes slow down teams and bury great talent.
                  </h2>
                </div>

                <div className="grid md:grid-cols-3 gap-5">
                  {HIRING_PROBLEMS.map((prob) => {
                    const Icon = prob.icon;
                    return (
                      <div
                        key={prob.title}
                        className="group rounded-3xl bg-[#111112] border border-[#242424] hover:border-[#DFFF00]/40 p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1"
                      >
                        <div className="flex items-center justify-between mb-6">
                          <div className="w-11 h-11 rounded-2xl bg-[#171718] border border-[#242424] group-hover:border-[#DFFF00]/45 flex items-center justify-center transition-colors">
                            <Icon className="w-5 h-5 text-[#DFFF00]" />
                          </div>
                          <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#171718] text-zinc-400 border border-[#242424]">
                            {prob.tag}
                          </span>
                        </div>
                        <h3 className="text-lg font-semibold text-white leading-snug">
                          {prob.title}
                        </h3>
                        <p className="text-sm text-zinc-400 mt-3 leading-relaxed">{prob.desc}</p>
                      </div>
                    );
                  })}
                </div>

                {/* Interactive Hiring Capacity Estimator */}
                <div
                  id="workflow-estimator"
                  className="mt-10 rounded-3xl p-[1px] bg-gradient-to-r from-[#DFFF00]/45 via-[#242424] to-[#DFFF00]/25"
                >
                  <div className="rounded-[23px] bg-[#101011] p-6 sm:p-8 grid lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-7 space-y-5">
                      <div>
                        <span className="text-[11px] font-mono uppercase tracking-wider text-[#DFFF00]">
                          Interactive Hiring Capacity Modeler
                        </span>
                        <h3 className="text-xl sm:text-2xl font-semibold text-white mt-1">
                          Model Your Team’s Monthly Screening Load
                        </h3>
                        <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                          Adjust sliders to estimate manual hours reclaimed when AI structures
                          first-round screening for human final review.
                        </p>
                      </div>

                      <div className="grid sm:grid-cols-3 gap-4">
                        <div className="rounded-2xl bg-[#161618] border border-[#242424] p-3.5 space-y-2">
                          <div className="flex justify-between text-xs">
                            <span className="text-zinc-400">Open Roles</span>
                            <span className="font-mono font-semibold text-[#DFFF00]">
                              {estRoles}
                            </span>
                          </div>
                          <input
                            type="range"
                            min="1"
                            max="40"
                            value={estRoles}
                            onChange={(e) => setEstRoles(Number(e.target.value))}
                            className="w-full accent-[#DFFF00] cursor-pointer"
                          />
                        </div>

                        <div className="rounded-2xl bg-[#161618] border border-[#242424] p-3.5 space-y-2">
                          <div className="flex justify-between text-xs">
                            <span className="text-zinc-400">Applicants / Role</span>
                            <span className="font-mono font-semibold text-[#DFFF00]">
                              {estApplicantsPerRole}
                            </span>
                          </div>
                          <input
                            type="range"
                            min="20"
                            max="300"
                            step="10"
                            value={estApplicantsPerRole}
                            onChange={(e) => setEstApplicantsPerRole(Number(e.target.value))}
                            className="w-full accent-[#DFFF00] cursor-pointer"
                          />
                        </div>

                        <div className="rounded-2xl bg-[#161618] border border-[#242424] p-3.5 space-y-2">
                          <div className="flex justify-between text-xs">
                            <span className="text-zinc-400">Manual Mins / CV</span>
                            <span className="font-mono font-semibold text-[#DFFF00]">
                              {estManualMins}m
                            </span>
                          </div>
                          <input
                            type="range"
                            min="5"
                            max="30"
                            value={estManualMins}
                            onChange={(e) => setEstManualMins(Number(e.target.value))}
                            className="w-full accent-[#DFFF00] cursor-pointer"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-5 rounded-2xl bg-[#151517] border border-[#242424] p-5 sm:p-6 space-y-4">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-xl bg-[#0D0D0E] border border-[#242424] p-3.5">
                          <div className="text-[10px] font-mono uppercase text-zinc-500">
                            Monthly Volume
                          </div>
                          <div className="text-xl font-mono font-semibold text-white mt-1">
                            {totalMonthlyApplicants}
                          </div>
                        </div>
                        <div className="rounded-xl bg-[#0D0D0E] border border-[#242424] p-3.5">
                          <div className="text-[10px] font-mono uppercase text-zinc-500">
                            Current Manual Effort
                          </div>
                          <div className="text-xl font-mono font-semibold text-zinc-300 mt-1">
                            {currentManualHours} hrs
                          </div>
                        </div>
                      </div>

                      <div className="rounded-xl bg-[#DFFF00]/10 border border-[#DFFF00]/35 p-4 flex items-center justify-between gap-3">
                        <div>
                          <div className="text-[10px] font-mono uppercase text-[#DFFF00]">
                            Estimated Team Time Reclaimed
                          </div>
                          <div className="text-2xl font-mono font-bold text-[#DFFF00] mt-0.5">
                            ~{reclaimedHours} hrs / mo
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => switchWorkspace('command')}
                          className="px-4 py-2 rounded-full bg-[#DFFF00] text-[#090909] text-xs font-semibold cursor-pointer shrink-0"
                        >
                          See Live Pipeline
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 04 · ONE PLATFORM. THE ENTIRE HIRING JOURNEY. */}
            <section id="hiring-journey" className="py-20 sm:py-28 border-t border-[#242424]/80">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                  <div className="max-w-2xl space-y-3">
                    <div className="text-xs font-mono uppercase tracking-widest text-[#DFFF00]">
                      04 · Core Product Workflow
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                      One Platform. The Entire Hiring Journey.
                    </h2>
                    <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                      Inspect how SyncRuit connects application intake, AI resume screening, live
                      interviews, structured evaluation, shortlisting, and offer workflows.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setAutoAdvance(!autoAdvance)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#141415] hover:bg-[#1C1C1E] border border-[#242424] text-xs font-medium text-zinc-300 self-start md:self-auto cursor-pointer"
                  >
                    {autoAdvance ? (
                      <>
                        <Pause className="w-3.5 h-3.5 text-[#DFFF00]" />
                        Auto-Walkthrough On
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 text-[#DFFF00]" />
                        Resume Walkthrough
                      </>
                    )}
                  </button>
                </div>

                <div className="grid lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-6 space-y-2.5">
                    {JOURNEY_STAGES.map((st, idx) => {
                      const Icon = st.icon;
                      const active = idx === stageIdx;
                      return (
                        <button
                          key={st.step}
                          type="button"
                          onClick={() => {
                            setStageIdx(idx);
                            setAutoAdvance(false);
                          }}
                          className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer flex items-start gap-4 ${
                            active
                              ? 'bg-[#151517] border-[#DFFF00]/60 shadow-[0_12px_40px_-18px_rgba(223,255,0,0.3)]'
                              : 'bg-[#101011] border-[#242424] hover:border-zinc-600'
                          }`}
                        >
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition-colors ${
                              active
                                ? 'bg-[#DFFF00] border-[#DFFF00] text-[#090909]'
                                : 'bg-[#171718] border-[#242424] text-zinc-400'
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm sm:text-base font-semibold text-white">
                                {st.title}
                              </span>
                              <span
                                className={`text-[11px] font-mono ${
                                  active ? 'text-[#DFFF00]' : 'text-zinc-500'
                                }`}
                              >
                                {st.step}
                              </span>
                            </div>
                            <p className="text-xs sm:text-sm text-zinc-400 mt-1 leading-relaxed">
                              {st.desc}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="lg:col-span-6 lg:sticky lg:top-24">
                    <div
                      key={activeStage.step}
                      className="rounded-3xl bg-[#111112] border border-[#242424] p-6 sm:p-8 shadow-2xl space-y-6 animate-fade-up"
                    >
                      <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#242424]">
                        <div>
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#DFFF00]">
                            Stage {activeStage.step} of 06 · {activeStage.badge}
                          </span>
                          <h3 className="text-xl font-semibold text-white mt-1.5">
                            {activeStage.previewTitle}
                          </h3>
                          <p className="text-xs text-zinc-400 mt-1">{activeStage.previewMeta}</p>
                        </div>
                        <div className="w-11 h-11 rounded-2xl bg-[#DFFF00]/10 border border-[#DFFF00]/30 flex items-center justify-center shrink-0">
                          <activeStage.icon className="w-5 h-5 text-[#DFFF00]" />
                        </div>
                      </div>

                      <div className="h-[3px] w-full rounded-full bg-[#1C1C1E] overflow-hidden">
                        <div className="h-full w-1/3 rounded-full bg-[#DFFF00] animate-beam" />
                      </div>

                      <div className="space-y-3">
                        {activeStage.rows.map((r) => (
                          <div
                            key={r.k}
                            className="rounded-2xl bg-[#161618] border border-[#242424] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                          >
                            <div>
                              <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                                {r.k}
                              </div>
                              <div className="text-sm text-zinc-100 font-medium mt-0.5">{r.v}</div>
                            </div>
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#DFFF00]/10 border border-[#DFFF00]/30 text-[11px] font-medium text-[#DFFF00] self-start sm:self-center shrink-0">
                              <Check className="w-3 h-3" />
                              {r.tag}
                            </span>
                          </div>
                        ))}
                      </div>

                      <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed pt-2 border-t border-[#242424]">
                        {activeStage.footerNote}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 05 · LIVE RESUME-TO-RUBRIC PARSER LAB (NEW SCALED CAPABILITY) */}
            <section id="resume-lab" className="py-20 sm:py-28 border-t border-[#242424]/80">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                  <div className="max-w-2xl space-y-3">
                    <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#DFFF00]">
                      <FileSearch className="w-3.5 h-3.5" />
                      05 · Live Resume-to-Rubric Engine
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                      Test Resume Parsing &amp; Probe Generation Live
                    </h2>
                    <p className="text-sm sm:text-base text-zinc-400">
                      Paste any resume text or load a sample profile below. SyncRuit maps verified
                      experience against role criteria and prepares tailored interview probes you
                      can launch directly into the Voice Studio.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {[
                      { id: 'frontend', label: 'Frontend Sample' },
                      { id: 'backend', label: 'Backend Sample' },
                      { id: 'behavioural', label: 'Product Sample' },
                    ].map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => {
                          setParserRole(s.id);
                          setResumeDraft(
                            s.id === 'behavioural' ? SAMPLE_RESUMES.product : SAMPLE_RESUMES[s.id]
                          );
                        }}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                          parserRole === s.id
                            ? 'bg-[#DFFF00] text-[#090909] border-[#DFFF00]'
                            : 'bg-[#141415] text-zinc-300 border-[#242424] hover:border-zinc-500'
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid lg:grid-cols-12 gap-6">
                  {/* Editable Resume Input */}
                  <div className="lg:col-span-6 rounded-3xl bg-[#111112] border border-[#242424] p-5 sm:p-6 flex flex-col space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-white">
                        Candidate Resume Text (Editable)
                      </span>
                      <span className="text-[11px] font-mono text-zinc-500">
                        {parsedResume.wordCount} words parsed
                      </span>
                    </div>
                    <textarea
                      rows={10}
                      value={resumeDraft}
                      onChange={(e) => setResumeDraft(e.target.value)}
                      placeholder="Paste candidate resume text here..."
                      className="flex-1 w-full rounded-2xl bg-[#0B0B0C] border border-[#242424] focus:border-[#DFFF00]/55 p-4 text-xs sm:text-sm font-mono text-zinc-200 leading-relaxed focus:outline-none resize-none"
                    />
                  </div>

                  {/* Structured Output + One-Click Studio Handoff */}
                  <div className="lg:col-span-6 rounded-3xl bg-[#111112] border border-[#242424] p-5 sm:p-6 flex flex-col justify-between space-y-5">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#242424]">
                        <div>
                          <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                            Rubric Assessment
                          </div>
                          <div className="text-sm font-semibold text-[#DFFF00] mt-0.5">
                            {parsedResume.alignmentBand}
                          </div>
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-[#DFFF00]/10 border border-[#DFFF00]/30 text-[11px] font-mono text-[#DFFF00]">
                          {parsedResume.matched.length} Verified Signals
                        </span>
                      </div>

                      <div>
                        <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 mb-2">
                          Extracted Role Competencies
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {parsedResume.matched.length > 0 ? (
                            parsedResume.matched.map((skill) => (
                              <span
                                key={skill}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#DFFF00]/12 border border-[#DFFF00]/35 text-xs text-[#DFFF00]"
                              >
                                <Check className="w-3 h-3" />
                                {skill}
                              </span>
                            ))
                          ) : (
                            <span className="text-xs text-zinc-500">
                              Add role-relevant experience to extract competency signals.
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                          Auto-Queued AI Interview Probes
                        </div>
                        {parsedResume.generatedProbes.map((probe, idx) => (
                          <div
                            key={idx}
                            className="rounded-xl bg-[#161618] border border-[#242424] p-3 text-xs text-zinc-200 leading-relaxed"
                          >
                            <span className="text-[#DFFF00] font-mono mr-2">0{idx + 1}</span>
                            {probe}
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={launchInterviewFromResume}
                      className="w-full py-3 rounded-full bg-[#DFFF00] hover:bg-[#ecff4d] text-[#090909] text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      Launch AI Interview With This Resume Context
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* 06 · MEET YOUR AI INTERVIEWER (EMBEDDED LIVE STUDIO) */}
            <section id="ai-interviewer" className="py-20 sm:py-28 border-t border-[#242424]/80">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-12 gap-8 items-end mb-8">
                  <div className="lg:col-span-7 space-y-3">
                    <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#DFFF00]">
                      <Radio className="w-3.5 h-3.5 animate-pulse" />
                      06 · Product Differentiation
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                      Meet Your AI Interviewer
                    </h2>
                    <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-2xl">
                      Speak or type directly with SyncRuit’s multi-turn AI interviewer right here,
                      or expand into our dedicated Full-Screen Studio workspace.
                    </p>
                  </div>

                  <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-2.5">
                    <button
                      type="button"
                      onClick={() => switchWorkspace('studio')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#DFFF00] hover:bg-[#ecff4d] text-[#090909] text-xs font-semibold transition-all cursor-pointer shadow-[0_0_24px_rgba(223,255,0,0.22)]"
                    >
                      Open Full-Screen Studio
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {renderInterviewStudioPanel(false)}
              </div>
            </section>

            {/* 07 · INTELLIGENCE BEYOND THE RESUME (RADAR + WEIGHT SLIDERS + BLIND REVIEW) */}
            <section id="intelligence" className="py-20 sm:py-28 border-t border-[#242424]/80">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-12 gap-10 items-center">
                  <div className="lg:col-span-5 space-y-6">
                    <div className="text-xs font-mono uppercase tracking-widest text-[#DFFF00]">
                      07 · Transparent Candidate Intelligence
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                      Intelligence Beyond the Resume
                    </h2>
                    <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                      Calibrate role-specific weights transparently and compare structured evidence
                      side by side—with optional Blind Review masking enabled in one click.
                    </p>

                    {/* Live Rubric Weight Sliders */}
                    <div className="rounded-2xl bg-[#111112] border border-[#242424] p-5 space-y-3.5">
                      <div className="flex items-center justify-between text-xs font-semibold text-white">
                        <span className="inline-flex items-center gap-1.5">
                          <Sliders className="w-3.5 h-3.5 text-[#DFFF00]" />
                          Interactive Rubric Weights
                        </span>
                        <span className="text-[10px] font-mono text-[#DFFF00]">REAL-TIME</span>
                      </div>
                      {[
                        { key: 'technical', label: 'Technical Depth' },
                        { key: 'communication', label: 'Communication Clarity' },
                        { key: 'collaboration', label: 'Collaboration & Fit' },
                      ].map((item) => (
                        <div key={item.key}>
                          <div className="flex justify-between text-[11px] text-zinc-400 mb-1">
                            <span>{item.label}</span>
                            <span className="font-mono text-zinc-200">
                              {rubricWeights[item.key]}%
                            </span>
                          </div>
                          <input
                            type="range"
                            min="10"
                            max="70"
                            value={rubricWeights[item.key]}
                            onChange={(e) =>
                              setRubricWeights((prev) => ({
                                ...prev,
                                [item.key]: Number(e.target.value),
                              }))
                            }
                            className="w-full accent-[#DFFF00] cursor-pointer"
                          />
                        </div>
                      ))}
                    </div>

                    <div className="rounded-2xl bg-[#131314] border border-[#DFFF00]/30 p-4 sm:p-5 space-y-1.5">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#DFFF00]">
                        <UserCheck className="w-4 h-4" />
                        Human-Reviewed Decision Support
                      </div>
                      <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                        SyncRuit supports hiring teams with transparent evidence rather than opaque
                        automated rejections. Hiring managers always make the final decision.
                      </p>
                    </div>
                  </div>

                  {/* Right Interactive Comparison Workbench */}
                  <div className="lg:col-span-7">
                    <div className="rounded-3xl bg-[#111112] border border-[#242424] p-6 sm:p-8 shadow-2xl space-y-6">
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#242424]">
                        <div className="flex flex-wrap items-center gap-2">
                          {candidates.slice(0, 2).map((p) => (
                            <button
                              key={p.id}
                              type="button"
                              onClick={() => setSelectedCandidateId(p.id)}
                              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                                activeCandidate?.id === p.id
                                  ? 'bg-[#DFFF00] text-[#090909] border-[#DFFF00]'
                                  : 'bg-[#171718] text-zinc-300 border-[#242424] hover:border-zinc-500'
                              }`}
                            >
                              {blindReview ? p.maskedName : p.realName} ({computeWeightedScore(p)}%)
                            </button>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setBlindReview(!blindReview)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                              blindReview
                                ? 'bg-[#DFFF00]/12 border-[#DFFF00]/45 text-[#DFFF00]'
                                : 'bg-[#171718] border-[#242424] text-zinc-400 hover:text-white'
                            }`}
                          >
                            {blindReview ? (
                              <EyeOff className="w-3.5 h-3.5" />
                            ) : (
                              <Eye className="w-3.5 h-3.5" />
                            )}
                            Blind Review
                          </button>

                          <button
                            type="button"
                            onClick={() => setOverlayCompare(!overlayCompare)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                              overlayCompare
                                ? 'bg-white text-[#090909] border-white font-semibold'
                                : 'bg-[#171718] border-[#242424] text-zinc-400 hover:text-white'
                            }`}
                          >
                            Compare Overlay
                          </button>
                        </div>
                      </div>

                      {activeCandidate && (
                        <div className="grid md:grid-cols-12 gap-6 items-center">
                          <div className="md:col-span-5">
                            <CompetencyRadar
                              competencies={activeCandidate.competencies}
                              compareCompetencies={
                                overlayCompare ? compareCandidate?.competencies : null
                              }
                              isLight={isLight}
                            />
                            <div className="flex items-center justify-center gap-4 mt-3 text-[11px] text-zinc-400">
                              <span className="inline-flex items-center gap-1.5">
                                <span className="w-2.5 h-2.5 rounded-full bg-[#DFFF00]" />
                                {blindReview
                                  ? activeCandidate.maskedName
                                  : activeCandidate.realName}
                              </span>
                              {overlayCompare && compareCandidate && (
                                <span className="inline-flex items-center gap-1.5">
                                  <span className="w-2.5 h-2.5 rounded-full bg-white/70" />
                                  {blindReview
                                    ? compareCandidate.maskedName
                                    : compareCandidate.realName}
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="md:col-span-7 space-y-4">
                            <div className="flex items-center justify-between">
                              <div>
                                <div className="text-xs text-zinc-500">
                                  {activeCandidate.headline}
                                </div>
                                <div className="text-base font-semibold text-white mt-0.5">
                                  {blindReview
                                    ? activeCandidate.maskedName
                                    : activeCandidate.realName}
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="text-xl font-mono font-semibold text-[#DFFF00]">
                                  {computeWeightedScore(activeCandidate)}%
                                </div>
                                <div className="text-[10px] text-zinc-500">Weighted Fit</div>
                              </div>
                            </div>

                            <div className="space-y-2.5">
                              <div className="rounded-xl bg-[#161618] border border-[#242424] p-3">
                                <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                                  Verified Resume Evidence
                                </div>
                                <div className="text-xs text-zinc-200 mt-0.5">
                                  {activeCandidate.resumeSignal}
                                </div>
                              </div>
                              <div className="rounded-xl bg-[#161618] border border-[#242424] p-3">
                                <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                                  Communication Signal
                                </div>
                                <div className="text-xs text-zinc-200 mt-0.5">
                                  {activeCandidate.commSignal}
                                </div>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => switchWorkspace('command')}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DFFF00] hover:underline cursor-pointer"
                            >
                              Inspect all requisitions in Enterprise Command →
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 08 · WHY BUSINESSES CHOOSE US + DUAL AUDIENCES */}
            <section id="why-us" className="py-20 sm:py-28 border-t border-[#242424]/80">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
                <div>
                  <div className="max-w-2xl mb-10 space-y-3">
                    <div className="text-xs font-mono uppercase tracking-widest text-[#DFFF00]">
                      08 · Enterprise Value
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                      Why Businesses Choose Us
                    </h2>
                  </div>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {ENTERPRISE_VALUES.map((val) => {
                      const Icon = val.icon;
                      return (
                        <div
                          key={val.title}
                          className="rounded-3xl bg-[#111112] border border-[#242424] hover:border-[#DFFF00]/45 p-6 transition-all duration-300 hover:-translate-y-1"
                        >
                          <div className="w-11 h-11 rounded-2xl bg-[#DFFF00]/10 border border-[#DFFF00]/25 flex items-center justify-center mb-5">
                            <Icon className="w-5 h-5 text-[#DFFF00]" />
                          </div>
                          <h3 className="text-lg font-semibold text-white">{val.title}</h3>
                          <p className="text-sm text-zinc-400 mt-2.5 leading-relaxed">{val.desc}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Dual Audiences */}
                <div id="dual-audiences" className="grid lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-7 rounded-[28px] p-[1px] bg-gradient-to-br from-[#DFFF00]/55 via-[#242424] to-[#171717] shadow-2xl">
                    <div className="h-full rounded-[27px] bg-[#111112] p-7 sm:p-10 flex flex-col justify-between gap-8">
                      <div className="space-y-4">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DFFF00]/12 border border-[#DFFF00]/35 text-xs font-semibold text-[#DFFF00]">
                          <Building2 className="w-3.5 h-3.5" />
                          For Enterprises · Primary Platform
                        </div>
                        <h3 className="text-2xl sm:text-3xl font-semibold text-white">
                          Automate your recruitment pipeline.
                        </h3>
                        <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                          Unify multi-requisition ATS pipelines, AI resume screening, live voice
                          interviews, and transparent team shortlisting inside one scalable command
                          centre.
                        </p>
                        <div className="flex flex-wrap gap-2 pt-1">
                          {['ATS Command', 'AI Interviews', 'Rubric Analytics', 'Webhooks & API'].map(
                            (pill) => (
                              <span
                                key={pill}
                                className="px-3 py-1.5 rounded-full bg-[#18181A] border border-[#242424] text-xs font-medium text-zinc-200"
                              >
                                {pill}
                              </span>
                            )
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-4">
                        <button
                          type="button"
                          onClick={() => switchWorkspace('command')}
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#DFFF00] hover:bg-[#ecff4d] text-[#090909] text-sm font-semibold transition-all cursor-pointer"
                        >
                          Open Enterprise Command
                          <ArrowRight className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => switchWorkspace('developers')}
                          className="text-xs font-medium text-zinc-400 hover:text-white transition-colors cursor-pointer"
                        >
                          Explore API &amp; Governance →
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 rounded-[28px] bg-[#111112] border border-[#242424] hover:border-zinc-500 transition-colors p-7 sm:p-10 flex flex-col justify-between gap-8">
                    <div className="space-y-4">
                      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#18181A] border border-[#242424] text-xs font-semibold text-zinc-200">
                        <GraduationCap className="w-3.5 h-3.5 text-[#DFFF00]" />
                        For Candidates
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-semibold text-white">
                        Prepare smarter. Interview better.
                      </h3>
                      <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                        Practise realistic voice and text interviews in Coach Mode, upload your own
                        resume context, and receive structured criterion feedback.
                      </p>
                      <div className="flex flex-wrap gap-2 pt-1">
                        {['Mock Interviews', 'Voice Feedback', 'Resume Coaching'].map((pill) => (
                          <span
                            key={pill}
                            className="px-3 py-1.5 rounded-full bg-[#18181A] border border-[#242424] text-xs font-medium text-zinc-300"
                          >
                            {pill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        handleSwitchTrack('frontend', 'coach');
                        switchWorkspace('studio');
                      }}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-zinc-200 text-[#090909] text-sm font-semibold transition-all cursor-pointer self-start"
                    >
                      Launch Coach Studio
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* 09 · ECOSYSTEM INTEGRATIONS + SECURITY + FAQ */}
            <section id="integrations" className="py-20 sm:py-28 border-t border-[#242424]/80">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
                {/* Integrations */}
                <div>
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                    <div className="max-w-2xl space-y-3">
                      <div className="text-xs font-mono uppercase tracking-widest text-[#DFFF00]">
                        09 · Integration Ecosystem
                      </div>
                      <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                        Designed to Fit Your Hiring Ecosystem
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => switchWorkspace('developers')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#151517] border border-[#242424] hover:border-[#DFFF00]/50 text-xs font-semibold text-[#DFFF00] cursor-pointer self-start md:self-auto"
                    >
                      Open Interactive API Playground
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {ECOSYSTEM_INTEGRATIONS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.title}
                          className="rounded-3xl bg-[#111112] border border-[#242424] hover:border-[#DFFF00]/35 p-6 transition-all"
                        >
                          <div className="flex items-center justify-between mb-5">
                            <div className="w-10 h-10 rounded-2xl bg-[#171718] border border-[#242424] flex items-center justify-center">
                              <Icon className="w-5 h-5 text-[#DFFF00]" />
                            </div>
                            <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#171718] text-zinc-400 border border-[#242424]">
                              {item.tag}
                            </span>
                          </div>
                          <h3 className="text-base font-semibold text-white">{item.title}</h3>
                          <p className="text-xs sm:text-sm text-zinc-400 mt-2 leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      );
                    })}

                    <div className="rounded-3xl bg-[#141415] border border-[#DFFF00]/30 p-6 flex flex-col justify-between">
                      <div>
                        <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#DFFF00] uppercase tracking-wider">
                          <Cpu className="w-3.5 h-3.5" />
                          Developer Ready
                        </div>
                        <h3 className="text-base font-semibold text-white mt-2.5">
                          Live Webhook &amp; SDK Sandbox
                        </h3>
                        <p className="text-xs sm:text-sm text-zinc-400 mt-2 leading-relaxed">
                          Test signed webhook events, inspect JSON schemas, and preview RBAC access
                          controls directly inside our Developer Hub.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => switchWorkspace('developers')}
                        className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#DFFF00] transition-colors cursor-pointer"
                      >
                        Launch Developer Hub
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Security Pillars */}
                <div id="security" className="rounded-[32px] bg-[#111112] border border-[#242424] p-7 sm:p-12">
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                    <div className="max-w-2xl space-y-3">
                      <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#DFFF00]">
                        <ShieldCheck className="w-4 h-4" />
                        10 · Enterprise Security &amp; Responsible AI
                      </div>
                      <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                        Enterprise-Grade Security &amp; Governance
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => switchWorkspace('developers')}
                      className="text-xs font-semibold text-[#DFFF00] hover:underline cursor-pointer self-start md:self-auto"
                    >
                      Inspect RBAC &amp; Retention Matrix →
                    </button>
                  </div>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {SECURITY_PILLARS.map((pillar) => {
                      const Icon = pillar.icon;
                      return (
                        <div
                          key={pillar.title}
                          className="rounded-2xl bg-[#161618] border border-[#242424] p-5 space-y-3"
                        >
                          <div className="w-9 h-9 rounded-xl bg-[#DFFF00]/10 border border-[#DFFF00]/25 flex items-center justify-center">
                            <Icon className="w-4 h-4 text-[#DFFF00]" />
                          </div>
                          <h3 className="text-sm font-semibold text-white">{pillar.title}</h3>
                          <p className="text-xs text-zinc-400 leading-relaxed">{pillar.desc}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* FAQ Accordion */}
                <div className="max-w-3xl mx-auto space-y-4">
                  <div className="text-center space-y-2 mb-6">
                    <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#DFFF00]">
                      <HelpCircle className="w-3.5 h-3.5" />
                      Frequently Asked Questions
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-semibold text-white">
                      Clarity for Hiring Teams &amp; Candidates
                    </h2>
                  </div>

                  {FAQ_ITEMS.map((item, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div
                        key={item.q}
                        className="rounded-2xl bg-[#111112] border border-[#242424] overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                          className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                        >
                          <span className="text-sm font-semibold text-white">{item.q}</span>
                          <ChevronDown
                            className={`w-4 h-4 text-[#DFFF00] shrink-0 transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-5 pb-4 text-xs sm:text-sm text-zinc-400 leading-relaxed border-t border-[#242424]/70 pt-3 animate-fade-up">
                            {item.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* 11 · ARCHITECTURAL NEON ARCH + CYLINDER PODIUM CTA */}
            <section className="py-16 sm:py-24">
              <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="relative rounded-[36px] overflow-hidden border border-[#242424] bg-[#0B0B0C] px-6 sm:px-12 pt-16 sm:pt-20 pb-24 sm:pb-28 text-center shadow-[0_32px_100px_-20px_rgba(0,0,0,0.95)]">
                  <svg
                    viewBox="0 0 900 440"
                    preserveAspectRatio="xMidYMax slice"
                    className="pointer-events-none absolute inset-0 w-full h-full"
                    aria-hidden="true"
                  >
                    <defs>
                      <radialGradient id="archAmbient" cx="50%" cy="62%" r="48%">
                        <stop offset="0%" stopColor="#DFFF00" stopOpacity="0.22" />
                        <stop offset="55%" stopColor="#DFFF00" stopOpacity="0.06" />
                        <stop offset="100%" stopColor="#090909" stopOpacity="0" />
                      </radialGradient>
                      <linearGradient id="podiumTop" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#262626" />
                        <stop offset="100%" stopColor="#121212" />
                      </linearGradient>
                      <linearGradient id="podiumBody" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#0D0D0D" />
                        <stop offset="30%" stopColor="#1B1B1C" />
                        <stop offset="50%" stopColor="#242424" />
                        <stop offset="72%" stopColor="#171718" />
                        <stop offset="100%" stopColor="#0B0B0B" />
                      </linearGradient>
                      <filter id="voltGlow" x="-25%" y="-25%" width="150%" height="150%">
                        <feGaussianBlur stdDeviation="7" result="blur" />
                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>

                    <rect x="0" y="0" width="900" height="440" fill="url(#archAmbient)" />
                    <path
                      d="M 215 365 A 235 235 0 0 1 685 365"
                      fill="none"
                      stroke="#DFFF00"
                      strokeWidth="3.5"
                      filter="url(#voltGlow)"
                      opacity="0.92"
                    />
                    <path
                      d="M 245 365 A 205 205 0 0 1 655 365"
                      fill="none"
                      stroke="#DFFF00"
                      strokeWidth="1"
                      opacity="0.28"
                    />
                    <path d="M 210 365 L 210 440 L 690 440 L 690 365 Z" fill="url(#podiumBody)" />
                    <ellipse
                      cx="450"
                      cy="365"
                      rx="240"
                      ry="32"
                      fill="url(#podiumTop)"
                      stroke="#DFFF00"
                      strokeOpacity="0.45"
                      strokeWidth="1.25"
                    />
                    <ellipse
                      cx="450"
                      cy="365"
                      rx="185"
                      ry="18"
                      fill="none"
                      stroke="#DFFF00"
                      strokeOpacity="0.2"
                      strokeWidth="1"
                    />
                  </svg>

                  <div className="relative z-10 max-w-2xl mx-auto space-y-6">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#141415]/90 border border-[#242424] text-xs font-medium text-[#DFFF00]">
                      <Sparkles className="w-3.5 h-3.5" />
                      Ready to Scale Your Hiring?
                    </div>

                    <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.06]">
                      Your Next Great Hire
                      <br />
                      <span
                        className="text-[#DFFF00]"
                        style={{ textShadow: '0 0 32px rgba(223,255,0,0.28)' }}
                      >
                        Starts Here.
                      </span>
                    </h2>

                    <p className="text-sm sm:text-base text-zinc-300 max-w-xl mx-auto leading-relaxed">
                      Bring structured, transparent intelligence into every step of your recruitment
                      journey.
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-3.5 pt-3">
                      <button
                        type="button"
                        onClick={() => {
                          setDemoDone(false);
                          setDemoOpen(true);
                        }}
                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#DFFF00] hover:bg-[#ecff4d] text-[#090909] text-sm font-semibold transition-all cursor-pointer shadow-[0_0_32px_rgba(223,255,0,0.32)]"
                      >
                        Book an Enterprise Demo
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => switchWorkspace('studio')}
                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#141415]/90 hover:bg-[#1E1E20] border border-[#242424] text-sm font-medium text-white transition-all cursor-pointer"
                      >
                        Start Your AI Interview
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        );
    }
  };

  return (
    <div
      className={`syncruit-root ${isLight ? 'theme-light' : 'theme-dark'} ${
        themeBouncing ? 'theme-bounce-active' : ''
      } min-h-screen bg-[#090909] text-white font-sans antialiased selection:bg-[#DFFF00] selection:text-[#090909] overflow-x-hidden relative flex flex-col`}
    >
      {/* Custom Keyframes, Architectural Grid & Smooth Bounce Light/Dark Theme Engine */}
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes wavePulse {
          0% { transform: scaleY(0.35); }
          100% { transform: scaleY(1); }
        }
        @keyframes beamSweep {
          0% { transform: translateX(-110%); opacity: 0; }
          30% { opacity: 1; }
          75% { opacity: 1; }
          100% { transform: translateX(320%); opacity: 0; }
        }
        @keyframes themeSurfaceBounce {
          0% { transform: scale(1); }
          35% { transform: scale(0.992); }
          72% { transform: scale(1.005); }
          100% { transform: scale(1); }
        }
        @keyframes themeIconSpring {
          0% { transform: scale(0.6) rotate(-75deg); }
          60% { transform: scale(1.25) rotate(16deg); }
          82% { transform: scale(0.94) rotate(-6deg); }
          100% { transform: scale(1) rotate(0deg); }
        }
        @keyframes floatBounceIn {
          0% { opacity: 0; transform: translateY(16px) scale(0.82); }
          65% { opacity: 1; transform: translateY(-4px) scale(1.05); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-fade-up {
          animation: fadeUp 0.32s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-beam {
          animation: beamSweep 2.9s ease-in-out infinite;
        }
        .animate-float-bounce {
          animation: floatBounceIn 0.42s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
        .theme-icon-bounce {
          animation: themeIconSpring 0.56s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .syncruit-root {
          transition: background-color 0.48s cubic-bezier(0.34, 1.56, 0.64, 1),
            color 0.35s ease;
        }
        .syncruit-root.theme-bounce-active main,
        .syncruit-root.theme-bounce-active header {
          animation: themeSurfaceBounce 0.52s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .architectural-grid {
          background-image:
            linear-gradient(to right, rgba(255, 255, 255, 0.026) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.026) 1px, transparent 1px);
          background-size: 48px 48px;
        }

        /* ================================================================
           ARCHITECTURAL LIGHT MODE DESIGN SYSTEM (WCAG HIGH-CONTRAST)
        ================================================================ */
        .theme-light {
          background-color: #F5F6F2 !important;
          color: #111210 !important;
        }
        .theme-light .architectural-grid {
          background-image:
            linear-gradient(to right, rgba(17, 18, 16, 0.045) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(17, 18, 16, 0.045) 1px, transparent 1px);
        }
        .theme-light header {
          background-color: rgba(245, 246, 242, 0.9) !important;
          border-color: #DFE2D8 !important;
        }
        .theme-light footer {
          background-color: #ECEEE7 !important;
          border-color: #D9DDD0 !important;
        }
        .theme-light [class*="bg-[#090909]"],
        .theme-light [class*="bg-[#0D0D0E]"],
        .theme-light [class*="bg-[#0D0D0D]"],
        .theme-light [class*="bg-[#0B0B0C]"] {
          background-color: #F0F2EB !important;
        }
        .theme-light [class*="bg-[#111112]"],
        .theme-light [class*="bg-[#101011]"],
        .theme-light [class*="bg-[#0E0E0F]"],
        .theme-light [class*="bg-[#0F0F10]"],
        .theme-light [class*="bg-[#121212]"],
        .theme-light [class*="bg-[#121213]"] {
          background-color: #FFFFFF !important;
          box-shadow: 0 8px 30px -14px rgba(17, 18, 16, 0.08);
        }
        .theme-light [class*="bg-[#131314]"],
        .theme-light [class*="bg-[#131313]"],
        .theme-light [class*="bg-[#141414]"],
        .theme-light [class*="bg-[#141415]"],
        .theme-light [class*="bg-[#151517]"],
        .theme-light [class*="bg-[#161618]"],
        .theme-light [class*="bg-[#171718]"],
        .theme-light [class*="bg-[#171719]"],
        .theme-light [class*="bg-[#18181A]"],
        .theme-light [class*="bg-[#18181B]"],
        .theme-light [class*="bg-[#19191B]"],
        .theme-light [class*="bg-[#1B1B1D]"],
        .theme-light [class*="bg-[#1B1B1E]"] {
          background-color: #F3F5EE !important;
        }
        .theme-light [class*="border-[#242424]"] {
          border-color: #DDE0D5 !important;
        }
        .theme-light .text-white,
        .theme-light .text-zinc-100,
        .theme-light .text-zinc-200 {
          color: #121310 !important;
        }
        .theme-light .text-zinc-300 {
          color: #363932 !important;
        }
        .theme-light .text-zinc-400 {
          color: #55594F !important;
        }
        .theme-light .text-zinc-500 {
          color: #6B7064 !important;
        }
        .theme-light [class*="text-[#DFFF00]"] {
          color: #4D6600 !important;
          text-shadow: none !important;
        }
        /* Keep Neon Volt pills bold & crisp with Obsidian text in Light Mode */
        .theme-light [class*="bg-[#DFFF00]"] {
          background-color: #DFFF00 !important;
          color: #090909 !important;
          border-color: #B9D400 !important;
        }
        .theme-light [class*="bg-[#DFFF00]/10"],
        .theme-light [class*="bg-[#DFFF00]/12"],
        .theme-light [class*="bg-[#DFFF00]/15"] {
          background-color: rgba(196, 232, 0, 0.24) !important;
          color: #3D5200 !important;
        }
        .theme-light input,
        .theme-light textarea,
        .theme-light select {
          color: #121310 !important;
        }
        .theme-light pre,
        .theme-light pre code {
          background-color: #121311 !important;
          color: #E7E9E2 !important;
        }
      `}</style>

      {/* Ambient Neon-Yellow Skylight Depth */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div
          className="absolute -top-64 left-1/2 -translate-x-1/2 w-[920px] h-[460px] rounded-full blur-[175px] opacity-[0.11]"
          style={{ backgroundColor: PALETTE.volt }}
        />
        <div
          className="absolute top-[52%] -right-56 w-[520px] h-[520px] rounded-full blur-[185px] opacity-[0.055]"
          style={{ backgroundColor: PALETTE.volt }}
        />
      </div>

      {/* Toast Feedback (positioned bottom-left so it never overlaps SyncBot or Go-to-Top) */}
      {toast && (
        <div className="fixed bottom-5 left-4 sm:left-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#121212]/95 backdrop-blur-xl border border-[#242424] shadow-[0_12px_40px_rgba(0,0,0,0.5)] text-xs sm:text-sm text-zinc-100 animate-fade-up max-w-[calc(100vw-6rem)] sm:max-w-md">
          <span className="w-2 h-2 rounded-full bg-[#DFFF00] shrink-0 shadow-[0_0_8px_#DFFF00]" />
          <span>{toast}</span>
        </div>
      )}

      {/* ====================================================================
          TOP NAVIGATION (MULTI-WORKSPACE SWITCHER + THEME BOUNCE + VOICE + DEMO)
      ==================================================================== */}
      <header className="sticky top-0 z-40 border-b border-[#242424]/80 bg-[#090909]/88 backdrop-blur-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          {/* Brand Mark */}
          <button
            type="button"
            onClick={() => switchWorkspace('overview')}
            className="flex items-center gap-2.5 group shrink-0 cursor-pointer"
          >
            <div className="w-8 h-8 rounded-xl bg-[#141414] border border-[#242424] group-hover:border-[#DFFF00]/60 transition-colors flex items-center justify-center">
              <div
                className="w-3.5 h-3.5 rounded-full transition-transform duration-500 group-hover:scale-110"
                style={{
                  background: `radial-gradient(circle at 30% 30%, #FFFFFF, ${PALETTE.volt})`,
                  boxShadow: '0 0 12px rgba(223,255,0,0.65)',
                }}
              />
            </div>
            <div className="text-left">
              <span className="text-base font-semibold tracking-tight text-white block leading-none">
                SyncRuit
              </span>
              <span className="text-[9px] font-mono uppercase tracking-widest text-[#DFFF00]">
                Enterprise Suite
              </span>
            </div>
          </button>

          {/* Desktop Multi-Workspace Switcher */}
          <nav className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-[#111112] border border-[#242424]">
            {WORKSPACES.map((ws) => {
              const Icon = ws.icon;
              const active = activeWorkspace === ws.id;
              return (
                <button
                  key={ws.id}
                  type="button"
                  onClick={() => switchWorkspace(ws.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-[#DFFF00] text-[#090909] font-semibold shadow-[0_0_16px_rgba(223,255,0,0.25)]'
                      : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {ws.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="hidden md:flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#141415] hover:bg-[#1B1B1D] border border-[#242424] text-xs text-zinc-400 hover:text-white transition-colors cursor-pointer"
              title="Open Command Palette"
            >
              <Command className="w-3.5 h-3.5 text-[#DFFF00]" />
              <span className="hidden xl:inline">Search</span>
              <kbd className="px-1.5 py-0.5 rounded bg-[#090909] border border-[#242424] text-[10px] font-mono text-zinc-300">
                ⌘K
              </kbd>
            </button>

            {/* Smooth Bounce Dark / Light Mode Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
              title={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
              className="relative inline-flex items-center w-14 h-8 p-1 rounded-full bg-[#141415] border border-[#242424] hover:border-[#DFFF00]/60 transition-all duration-300 cursor-pointer shrink-0"
            >
              <span
                className={`w-6 h-6 rounded-full bg-[#DFFF00] text-[#090909] flex items-center justify-center shadow-[0_0_12px_rgba(223,255,0,0.4)] transition-transform duration-500 ${
                  isLight ? 'translate-x-6' : 'translate-x-0'
                }`}
                style={{ transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }}
              >
                <span key={theme} className="theme-icon-bounce inline-flex">
                  {isLight ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                const next = !voiceEnabled;
                setVoiceEnabled(next);
                if (!next) {
                  try {
                    speechTokenRef.current += 1;
                    window.speechSynthesis?.cancel();
                  } catch {
                    // Ignore
                  }
                }
                notify(next ? 'Natural Female AI Voice enabled' : 'AI Voice muted');
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                voiceEnabled
                  ? 'bg-[#DFFF00]/10 border-[#DFFF00]/40 text-[#DFFF00]'
                  : 'bg-[#141414] border-[#242424] text-zinc-400 hover:text-white'
              }`}
              title={selectedVoiceName ? `Active voice: ${selectedVoiceName}` : 'Toggle AI Voice'}
            >
              {voiceEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span className="hidden xl:inline">{voiceEnabled ? 'Voice On' : 'Muted'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setDemoDone(false);
                setDemoOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#DFFF00] hover:bg-[#ecff4d] text-[#090909] text-xs font-semibold transition-all cursor-pointer shadow-[0_0_24px_rgba(223,255,0,0.28)]"
            >
              Book a Demo
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Action Bar (Theme Bounce + Command + Menu) */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-[#141414] border border-[#242424] text-[#DFFF00]"
              aria-label="Toggle Light/Dark Mode"
            >
              <span key={theme} className="theme-icon-bounce inline-flex">
                {isLight ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="p-2 rounded-xl bg-[#141414] border border-[#242424] text-[#DFFF00]"
              aria-label="Command Palette"
            >
              <Command className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
              className="p-2 rounded-xl bg-[#141414] border border-[#242424] text-zinc-200"
              aria-label="Toggle Menu"
            >
              {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileNavOpen && (
          <div className="lg:hidden border-t border-[#242424] bg-[#0D0D0D] px-4 py-4 space-y-2.5 animate-fade-up">
            {WORKSPACES.map((ws) => {
              const Icon = ws.icon;
              const active = activeWorkspace === ws.id;
              return (
                <button
                  key={ws.id}
                  type="button"
                  onClick={() => switchWorkspace(ws.id)}
                  className={`w-full text-left px-3.5 py-3 rounded-2xl border flex items-center gap-3 ${
                    active
                      ? 'bg-[#DFFF00] text-[#090909] border-[#DFFF00] font-semibold'
                      : 'bg-[#141415] text-zinc-200 border-[#242424]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <div>
                    <div className="text-xs font-semibold">{ws.label}</div>
                    <div className={`text-[11px] ${active ? 'text-black/70' : 'text-zinc-500'}`}>
                      {ws.desc}
                    </div>
                  </div>
                </button>
              );
            })}
            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                type="button"
                onClick={() => setVoiceEnabled(!voiceEnabled)}
                className="py-2.5 rounded-full border border-[#242424] text-xs font-medium text-zinc-200"
              >
                {voiceEnabled ? 'Voice On' : 'Voice Off'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileNavOpen(false);
                  setDemoDone(false);
                  setDemoOpen(true);
                }}
                className="py-2.5 rounded-full bg-[#DFFF00] text-[#090909] text-xs font-semibold"
              >
                Book a Demo
              </button>
            </div>
          </div>
        )}
      </header>

      {/* ACTIVE WORKSPACE SURFACE */}
      <main className="relative z-10 architectural-grid flex-1">{renderWorkspaceContent()}</main>

      {/* ====================================================================
          FOOTER (4-COLUMN ENTERPRISE NAVIGATION)
      ==================================================================== */}
      <footer id="footer" className="relative z-10 border-t border-[#242424] bg-[#060606] pt-14 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-8 pb-12 border-b border-[#242424]/80">
            <div className="col-span-2 space-y-4 pr-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#141414] border border-[#242424] flex items-center justify-center">
                  <div
                    className="w-3.5 h-3.5 rounded-full"
                    style={{
                      background: `radial-gradient(circle at 30% 30%, #FFFFFF, ${PALETTE.volt})`,
                      boxShadow: '0 0 10px rgba(223,255,0,0.55)',
                    }}
                  />
                </div>
                <span className="text-base font-semibold text-white">SyncRuit</span>
              </div>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-xs">
                Scaled AI recruitment platform for modern enterprises, paired with a voice-enabled
                practice studio for candidates.
              </p>
              <div className="inline-flex items-center gap-2 text-xs text-[#DFFF00]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#DFFF00] animate-pulse" />
                5 Interactive Workspaces + SyncBot Online
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
                Workspaces
              </h4>
              <ul className="space-y-2.5 text-xs text-zinc-400">
                {WORKSPACES.map((ws) => (
                  <li key={ws.id}>
                    <button
                      type="button"
                      onClick={() => switchWorkspace(ws.id)}
                      className="hover:text-[#DFFF00] transition-colors cursor-pointer"
                    >
                      {ws.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white">Platform</h4>
              <ul className="space-y-2.5 text-xs text-zinc-400">
                {[
                  { label: 'Resume-to-Rubric Lab', run: () => switchWorkspace('overview', '#resume-lab') },
                  { label: 'Hiring Journey', run: () => switchWorkspace('overview', '#hiring-journey') },
                  { label: 'Candidate Intelligence', run: () => switchWorkspace('overview', '#intelligence') },
                  { label: 'Enterprise Value', run: () => switchWorkspace('overview', '#why-us') },
                ].map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={link.run}
                      className="hover:text-[#DFFF00] transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
                Developers
              </h4>
              <ul className="space-y-2.5 text-xs text-zinc-400">
                {[
                  { label: 'Webhook Sandbox', run: () => switchWorkspace('developers') },
                  { label: 'Node & Python SDKs', run: () => switchWorkspace('developers') },
                  { label: 'RBAC Governance', run: () => switchWorkspace('developers') },
                  { label: 'Command Palette (⌘K)', run: () => setPaletteOpen(true) },
                ].map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={link.run}
                      className="hover:text-[#DFFF00] transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white">Legal</h4>
              <ul className="space-y-2.5 text-xs text-zinc-400">
                {[
                  { label: 'Privacy Policy', msg: 'Strict tenant isolation and candidate data retention controls.' },
                  { label: 'Terms of Service', msg: 'Terms govern enterprise and candidate platform usage.' },
                  { label: 'Responsible AI Charter', msg: 'Human-in-the-loop governance required on all hiring decisions.' },
                  { label: 'Security', run: () => switchWorkspace('developers') },
                ].map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={() => (link.run ? link.run() : notify(link.msg))}
                      className="hover:text-[#DFFF00] transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
            <span>© 2026 SyncRuit. All rights reserved.</span>
            <span>Structured, transparent, human-reviewed hiring intelligence.</span>
          </div>
        </div>
      </footer>

      {/* ====================================================================
          FLOATING CONTROLS: GO-TO-TOP BUTTON + INTEGRATED SYNCBOT ASSISTANT
      ==================================================================== */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3 pointer-events-none">
        {/* Smooth Bounce Go-To-Top Button */}
        {showGoToTop && !botOpen && (
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Go to top"
            title="Back to top"
            className="pointer-events-auto animate-float-bounce w-11 h-11 rounded-full bg-[#141415]/95 hover:bg-[#DFFF00] text-zinc-200 hover:text-[#090909] border border-[#242424] hover:border-[#DFFF00] shadow-[0_10px_30px_rgba(0,0,0,0.45)] flex items-center justify-center transition-all duration-300 hover:-translate-y-1 cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}

        {/* SyncBot Expanded Panel (Cross-Device Adaptive) */}
        {botOpen && (
          <div className="pointer-events-auto w-[calc(100vw-2rem)] sm:w-[390px] max-h-[76vh] rounded-3xl bg-[#111112] border border-[#242424] shadow-[0_24px_80px_rgba(0,0,0,0.65)] flex flex-col overflow-hidden animate-float-bounce">
            {/* SyncBot Header */}
            <div className="px-4 py-3.5 border-b border-[#242424] bg-[#141415] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#DFFF00] text-[#090909] flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-white flex items-center gap-1.5">
                    SyncBot
                    <span className="w-1.5 h-1.5 rounded-full bg-[#DFFF00] animate-pulse" />
                  </div>
                  <div className="text-[10px] text-zinc-400">
                    SyncRuit AI Platform Assistant
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    const next = !botVoiceReply;
                    setBotVoiceReply(next);
                    notify(next ? 'SyncBot female voice replies enabled' : 'SyncBot voice replies muted');
                  }}
                  className={`p-2 rounded-xl border text-xs cursor-pointer transition-colors ${
                    botVoiceReply
                      ? 'bg-[#DFFF00]/15 border-[#DFFF00]/45 text-[#DFFF00]'
                      : 'bg-transparent border-transparent text-zinc-400 hover:text-white'
                  }`}
                  title="Toggle SyncBot natural female voice readout"
                  aria-label="Toggle SyncBot voice"
                >
                  {botVoiceReply ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setBotMessages([
                      {
                        id: `bot-reset-${Date.now()}`,
                        role: 'bot',
                        text: 'Conversation reset. How can I help you explore SyncRuit today?',
                        actions: [
                          { label: 'Enterprise Command', type: 'workspace', target: 'command' },
                          { label: 'Voice Studio', type: 'workspace', target: 'studio' },
                        ],
                      },
                    ])
                  }
                  className="p-2 rounded-xl text-zinc-400 hover:text-white cursor-pointer"
                  title="Reset SyncBot conversation"
                  aria-label="Reset SyncBot"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setBotOpen(false)}
                  className="p-2 rounded-xl text-zinc-400 hover:text-white cursor-pointer"
                  aria-label="Close SyncBot"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* SyncBot Messages */}
            <div
              ref={botScrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-3.5 min-h-[240px] max-h-[380px]"
            >
              {botMessages.map((msg) => {
                const isBot = msg.role === 'bot';
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col animate-fade-up ${isBot ? 'items-start' : 'items-end'}`}
                  >
                    <div
                      className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed ${
                        isBot
                          ? 'bg-[#161618] border border-[#242424] text-zinc-200 rounded-tl-sm'
                          : 'bg-[#DFFF00] text-[#090909] font-medium rounded-tr-sm'
                      }`}
                    >
                      {msg.text}
                    </div>
                    {isBot && msg.actions && msg.actions.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {msg.actions.map((act) => (
                          <button
                            key={act.label}
                            type="button"
                            onClick={() => handleBotAction(act)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#DFFF00]/12 hover:bg-[#DFFF00] border border-[#DFFF00]/40 text-[11px] font-semibold text-[#DFFF00] hover:text-[#090909] transition-colors cursor-pointer"
                          >
                            {act.label}
                            <ArrowUpRight className="w-3 h-3" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {botThinking && (
                <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-[#161618] border border-[#242424] text-xs text-zinc-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#DFFF00] animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#DFFF00] animate-bounce [animation-delay:0.15s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#DFFF00] animate-bounce [animation-delay:0.3s]" />
                </div>
              )}
            </div>

            {/* Quick Prompt Chips */}
            <div className="px-3.5 pb-2 flex gap-1.5 overflow-x-auto no-scrollbar">
              {SYNCBOT_QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handleBotSend(prompt)}
                  className="shrink-0 px-2.5 py-1 rounded-full bg-[#161618] hover:border-[#DFFF00]/50 border border-[#242424] text-[11px] text-zinc-300 cursor-pointer transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* SyncBot Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleBotSend(botInput);
              }}
              className="p-3 border-t border-[#242424] bg-[#0B0B0C]"
            >
              <div className="flex items-center gap-2 rounded-2xl bg-[#161618] border border-[#242424] focus-within:border-[#DFFF00]/60 px-3 py-2">
                <input
                  type="text"
                  value={botInput}
                  onChange={(e) => setBotInput(e.target.value)}
                  placeholder="Ask SyncBot anything..."
                  className="flex-1 bg-transparent text-xs sm:text-sm text-white placeholder:text-zinc-500 focus:outline-none min-w-0"
                />
                <button
                  type="submit"
                  disabled={!botInput.trim() || botThinking}
                  className="p-2 rounded-xl bg-[#DFFF00] hover:bg-[#ecff4d] disabled:opacity-35 text-[#090909] cursor-pointer shrink-0"
                  aria-label="Send message to SyncBot"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>
        )}

        {/* SyncBot Launcher Button */}
        {!botOpen && (
          <button
            type="button"
            onClick={() => setBotOpen(true)}
            className="pointer-events-auto inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#DFFF00] hover:bg-[#ecff4d] text-[#090909] text-xs font-semibold shadow-[0_12px_36px_rgba(223,255,0,0.32)] transition-transform duration-300 hover:scale-105 active:scale-95 cursor-pointer"
            aria-label="Open SyncBot Assistant"
          >
            <Bot className="w-4 h-4" />
            <span>SyncBot</span>
            <span className="w-2 h-2 rounded-full bg-[#090909] animate-pulse" />
          </button>
        )}
      </div>

      {/* ====================================================================
          GLOBAL COMMAND PALETTE MODAL (⌘K / CTRL+K)
      ==================================================================== */}
      {paletteOpen && (
        <div
          onClick={() => setPaletteOpen(false)}
          className="fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-28 px-4 bg-black/80 backdrop-blur-md animate-fade-up"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl bg-[#111112] border border-[#242424] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#242424]">
              <Search className="w-4 h-4 text-[#DFFF00] shrink-0" />
              <input
                ref={paletteInputRef}
                type="text"
                value={paletteQuery}
                onChange={(e) => setPaletteQuery(e.target.value)}
                placeholder="Jump to workspace, toggle Blind Review, or launch AI Studio..."
                className="flex-1 bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setPaletteOpen(false)}
                className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#1B1B1D] text-zinc-400 cursor-pointer"
              >
                ESC
              </button>
            </div>
            <div className="p-2 max-h-80 overflow-y-auto space-y-1">
              {paletteActions.map((act) => {
                const Icon = act.icon;
                return (
                  <button
                    key={act.label}
                    type="button"
                    onClick={act.run}
                    className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl hover:bg-[#1A1A1D] text-left transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-4 h-4 text-zinc-400 group-hover:text-[#DFFF00]" />
                      <span className="text-xs sm:text-sm text-zinc-200 group-hover:text-white">
                        {act.label}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#171719] text-zinc-400 border border-[#242424]">
                      {act.hint}
                    </span>
                  </button>
                );
              })}
              {paletteActions.length === 0 && (
                <div className="py-8 text-center text-xs text-zinc-500">
                  No matching platform commands found.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          OFFER LETTER WORKFLOW DRAFT MODAL (FROM ENTERPRISE COMMAND)
      ==================================================================== */}
      {offerModalCandidate && (
        <div
          onClick={() => setOfferModalCandidate(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-up"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl bg-[#111112] border border-[#DFFF00]/40 p-6 sm:p-7 shadow-2xl space-y-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#DFFF00]">
                  Stage 06 · Offer Coordination Draft
                </span>
                <h3 className="text-xl font-semibold text-white mt-1">
                  {blindReview ? offerModalCandidate.maskedName : offerModalCandidate.realName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOfferModalCandidate(null)}
                className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-[#1C1C1E] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 rounded-2xl bg-[#161618] border border-[#242424] p-4 text-xs">
              <div className="flex justify-between gap-4">
                <span className="text-zinc-500">Candidate Reference</span>
                <span className="font-mono text-zinc-200">{offerModalCandidate.id}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-zinc-500">Compensation Band</span>
                <span className="text-zinc-200">{offerModalCandidate.offerDraft.compensation}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-zinc-500">Target Start Window</span>
                <span className="text-zinc-200">{offerModalCandidate.offerDraft.startWindow}</span>
              </div>
              <div className="pt-2 border-t border-[#242424]">
                <div className="text-zinc-500 mb-1">Panel Sign-Off Summary</div>
                <div className="text-zinc-200">{offerModalCandidate.offerDraft.panelNotes}</div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setOfferModalCandidate(null)}
                className="px-4 py-2 rounded-full border border-[#242424] text-xs font-medium text-zinc-300 cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  notify(
                    `Offer package queued for HR sign-off (${offerModalCandidate.id})`
                  );
                  setOfferModalCandidate(null);
                }}
                className="px-5 py-2 rounded-full bg-[#DFFF00] text-[#090909] text-xs font-semibold cursor-pointer"
              >
                Send for HR Sign-Off
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          BOOK A DEMO MODAL
      ==================================================================== */}
      {demoOpen && (
        <div
          onClick={() => setDemoOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-up"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-3xl bg-[#111112] border border-[#242424] p-6 sm:p-7 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3 mb-5">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#DFFF00]">
                  Enterprise Walkthrough
                </span>
                <h3 className="text-xl font-semibold text-white mt-1">Book a Live Demo</h3>
              </div>
              <button
                type="button"
                onClick={() => setDemoOpen(false)}
                className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-[#1C1C1E] cursor-pointer"
                aria-label="Close dialog"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {demoDone ? (
              <div className="py-6 text-center space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#DFFF00]/15 border border-[#DFFF00]/35 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6 text-[#DFFF00]" />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-white">Demo Request Confirmed</h4>
                  <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                    Thank you, {demoForm.name}. We’ve noted your interest in{' '}
                    <span className="text-zinc-200">{demoForm.focus}</span> and will reach out to{' '}
                    <span className="text-[#DFFF00]">{demoForm.email}</span>.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDemoOpen(false)}
                  className="px-6 py-2.5 rounded-full bg-[#DFFF00] text-[#090909] text-xs font-semibold cursor-pointer"
                >
                  Return to SyncRuit
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitDemo} className="space-y-4">
                <div>
                  <label className="block text-xs text-zinc-400 mb-1.5">Full Name</label>
                  <input
                    type="text"
                    required
                    value={demoForm.name}
                    onChange={(e) => setDemoForm({ ...demoForm, name: e.target.value })}
                    placeholder="Alex Morgan"
                    className="w-full rounded-xl bg-[#161618] border border-[#242424] focus:border-[#DFFF00]/60 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-400 mb-1.5">Work Email</label>
                  <input
                    type="email"
                    required
                    value={demoForm.email}
                    onChange={(e) => setDemoForm({ ...demoForm, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="w-full rounded-xl bg-[#161618] border border-[#242424] focus:border-[#DFFF00]/60 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-400 mb-1.5">Company</label>
                  <input
                    type="text"
                    value={demoForm.company}
                    onChange={(e) => setDemoForm({ ...demoForm, company: e.target.value })}
                    placeholder="Acme Technologies"
                    className="w-full rounded-xl bg-[#161618] border border-[#242424] focus:border-[#DFFF00]/60 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-400 mb-1.5">Primary Focus</label>
                  <select
                    value={demoForm.focus}
                    onChange={(e) => setDemoForm({ ...demoForm, focus: e.target.value })}
                    className="w-full rounded-xl bg-[#161618] border border-[#242424] focus:border-[#DFFF00]/60 px-3.5 py-2.5 text-sm text-white focus:outline-none"
                  >
                    <option>Enterprise Hiring Automation</option>
                    <option>Conversational AI Interviews</option>
                    <option>ATS &amp; API Integrations</option>
                    <option>Custom Evaluation Rubrics</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-[#DFFF00] hover:bg-[#ecff4d] text-[#090909] text-sm font-semibold transition-colors cursor-pointer"
                >
                  Request Enterprise Demo
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <SyncRuitPlatform />
    </ErrorBoundary>
  );
}
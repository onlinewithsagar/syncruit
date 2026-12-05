import React, { useState, useEffect, useRef, useCallback } from 'react';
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
} from 'lucide-react';

// ============================================================================
// DESIGN TOKENS & STRUCTURED CONTENT (DEEP BLACK + NEON YELLOW + CHARCOAL)
// ============================================================================

const PALETTE = {
  black: '#090909',
  surface: '#111111',
  charcoal: '#242424',
  volt: '#DFFF00', // Neon Yellow primary highlight
  white: '#FFFFFF',
};

const NAV_DROPDOWNS = [
  {
    id: 'platform',
    label: 'Platform',
    items: [
      {
        label: 'AI Interviews',
        desc: 'Real-time voice & text interviews with dynamic follow-ups',
        target: '#ai-interviewer',
      },
      {
        label: 'Resume Screening',
        desc: 'Skill extraction mapped cleanly to job requirements',
        target: '#hiring-journey',
      },
      {
        label: 'Evaluation',
        desc: 'Structured, explainable candidate competency reports',
        target: '#intelligence',
      },
      {
        label: 'Analytics',
        desc: 'End-to-end stage visibility for modern hiring teams',
        target: '#hero-console',
      },
    ],
  },
  {
    id: 'solutions',
    label: 'Solutions',
    items: [
      {
        label: 'Enterprise Hiring',
        desc: 'Automate screening, interviewing, and shortlisting at scale',
        target: '#dual-audiences',
      },
      {
        label: 'Candidate Practice',
        desc: 'Role-specific mock interviews with real-time AI feedback',
        target: '#ai-interviewer',
      },
    ],
  },
  {
    id: 'resources',
    label: 'Resources',
    items: [
      {
        label: 'Documentation',
        desc: 'Setup guides, workflow specs, and rubric references',
        target: '#integrations',
      },
      {
        label: 'Blog',
        desc: 'Perspectives on structured and responsible AI hiring',
        target: '#security',
      },
      {
        label: 'FAQs',
        desc: 'Answers for hiring leaders, HR teams, and candidates',
        target: '#footer',
      },
    ],
  },
  {
    id: 'company',
    label: 'Company',
    items: [
      {
        label: 'About',
        desc: 'How we build human-reviewed hiring intelligence',
        target: '#why-us',
      },
      {
        label: 'Contact',
        desc: 'Schedule a walkthrough with our solutions team',
        target: 'demo',
      },
    ],
  },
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

const HERO_PIPELINE_ROWS = [
  {
    id: 'REQ-401',
    candidate: 'Candidate #401',
    role: 'Senior Backend Engineer',
    stage: 'AI Interview Complete',
    summary: 'Strong distributed-queue & idempotency reasoning; transcript ready for panel.',
    status: 'Shortlist Ready',
  },
  {
    id: 'REQ-408',
    candidate: 'Candidate #408',
    role: 'Staff Frontend Engineer',
    stage: 'Live Voice Round',
    summary: 'Exploring React rendering bottlenecks referenced in resume project.',
    status: 'In Progress',
  },
  {
    id: 'REQ-412',
    candidate: 'Candidate #412',
    role: 'Product Operations Lead',
    stage: 'Resume Screened',
    summary: 'Cross-functional roadmap execution aligned with role competency rubric.',
    status: 'Interview Queued',
  },
];

const INTERVIEW_ROLES = {
  frontend: {
    id: 'frontend',
    label: 'Frontend Engineer',
    style: 'Technical · Resume-Aware',
    resumeNote: 'Resume excerpt: Architected a real-time analytics workspace in React & TypeScript.',
    opening:
      'I reviewed your resume and noticed you built a real-time analytics workspace in React. When rapid telemetry updates began slowing down interactions, how did you isolate bottlenecks and keep the interface responsive?',
    sampleAnswer:
      'I profiled commit times in React DevTools, moved high-frequency stream updates out of global context into scoped stores, virtualized large data grids, and throttled visual recalculations with requestAnimationFrame so user typing stayed instant.',
  },
  backend: {
    id: 'backend',
    label: 'Backend Systems',
    style: 'Architecture · Follow-Up Probe',
    resumeNote: 'Resume excerpt: Built high-throughput webhook ingestion pipelines on PostgreSQL.',
    opening:
      'Your resume highlights designing webhook ingestion pipelines. If an external provider retries duplicate payloads during a sudden traffic burst, how would you design idempotent processing without losing observability?',
    sampleAnswer:
      'I generate deterministic idempotency keys at ingress backed by a unique constraint store, decouple webhook acknowledgement from background workers using a durable queue, and route repeated failures to a monitored dead-letter queue.',
  },
  behavioural: {
    id: 'behavioural',
    label: 'Product & Leadership',
    style: 'Behavioural · Stakeholder Alignment',
    resumeNote: 'Resume excerpt: Led cross-functional releases across design, product, and engineering.',
    opening:
      'Walk me through a launch where engineering and business stakeholders disagreed sharply on scope right before a deadline. How did you structure the trade-off conversation and drive alignment?',
    sampleAnswer:
      'I aligned everyone around explicit customer impact criteria, laid out the reliability risk of rushing non-critical edge cases, proposed a phased release shipping core value on time, and documented clear follow-up milestones.',
  },
};

const INTERVIEW_STYLES = [
  { id: 'balanced', label: 'Balanced Evaluator' },
  { id: 'technical', label: 'Deep Technical Probe' },
  { id: 'coach', label: 'Candidate Practice Coach' },
];

const INTELLIGENCE_PROFILES = [
  {
    id: 'profile-a',
    realName: 'Elena Vance',
    maskedName: 'Candidate #A-104',
    role: 'Senior Frontend Engineer',
    resumeSignal: 'Verified React, TypeScript & performance profiling depth',
    commSignal: 'Clear structure; articulates engineering trade-offs concisely',
    competencies: [
      { label: 'Technical Depth', value: 93 },
      { label: 'Problem Solving', value: 90 },
      { label: 'Communication', value: 94 },
      { label: 'Role Fit', value: 91 },
      { label: 'Collaboration', value: 88 },
    ],
    highlights: [
      'Connected resume project directly to measurable UI latency improvements',
      'Explained state boundaries and regression safeguards clearly under follow-up',
    ],
    guidance: 'Suggested next step: Hiring manager architecture discussion.',
  },
  {
    id: 'profile-b',
    realName: 'Marcus Chen',
    maskedName: 'Candidate #B-209',
    role: 'Senior Frontend Engineer',
    resumeSignal: 'Full-stack TypeScript, API orchestration & design systems',
    commSignal: 'Thoughtful pacing; strong collaborative ownership framing',
    competencies: [
      { label: 'Technical Depth', value: 86 },
      { label: 'Problem Solving', value: 91 },
      { label: 'Communication', value: 88 },
      { label: 'Role Fit', value: 87 },
      { label: 'Collaboration', value: 95 },
    ],
    highlights: [
      'Demonstrated calm cross-team leadership during complex release rollouts',
      'Showed strong awareness of testing strategy and developer ergonomics',
    ],
    guidance: 'Suggested next step: Technical deep-dive on high-frequency client state.',
  },
];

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

// ============================================================================
// LIVING 3D NEON-YELLOW NEURAL CORE (60FPS INTERACTIVE PARTICLE SPHERE)
// ============================================================================

/**
 * Interactive 3D particle sphere rendered in Neon Yellow (#DFFF00) and crisp
 * white highlights. Responds to mouse tilt and live AI state transitions
 * (idle, listening, thinking, speaking).
 */
const LivingNeuralOrb = ({ aiState = 'idle', compact = false, onInteract }) => {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frameId;
    let width = 0;
    let height = 0;

    const count = compact ? 150 : 210;
    const nodes = Array.from({ length: count }, (_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      return {
        phi,
        theta,
        phase: Math.random() * Math.PI * 2,
        size: 1.0 + Math.random() * 1.5,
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
        // Ignore resize error
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    let t = 0;

    const render = () => {
      const speed =
        aiState === 'thinking'
          ? 2.5
          : aiState === 'speaking'
          ? 1.9
          : aiState === 'listening'
          ? 1.55
          : 0.72;
      t += 0.012 * speed;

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

      // Subtle volumetric Neon Yellow aura
      const aura = ctx.createRadialGradient(cx, cy, baseR * 0.08, cx, cy, baseR * 1.65 * pulse);
      aura.addColorStop(0, 'rgba(223, 255, 0, 0.24)');
      aura.addColorStop(0.45, 'rgba(223, 255, 0, 0.08)');
      aura.addColorStop(1, 'rgba(9, 9, 9, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, cy, baseR * 1.65 * pulse, 0, Math.PI * 2);
      ctx.fill();

      // Precision orbital rings
      for (let r = 0; r < 2; r++) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(t * (0.24 + r * 0.14) * (r === 0 ? 1 : -1));
        ctx.scale(1, 0.4 + r * 0.16);
        ctx.beginPath();
        ctx.arc(0, 0, baseR * (1.18 + r * 0.17) * pulse, 0, Math.PI * 2);
        ctx.strokeStyle = r === 0 ? 'rgba(223, 255, 0, 0.24)' : 'rgba(255, 255, 255, 0.12)';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      }

      const rotY = t * 0.72 + (pointerRef.current.active ? pointerRef.current.x * 0.65 : 0);
      const rotX =
        Math.sin(t * 0.42) * 0.32 + (pointerRef.current.active ? pointerRef.current.y * 0.5 : 0);
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const projected = [];
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const amp =
          aiState === 'speaking'
            ? 0.17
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
      ctx.lineWidth = 0.6;
      for (let i = 0; i < projected.length; i += 2) {
        const a = projected[i];
        if (a.z < -baseR * 0.15) continue;
        for (let j = i + 1; j < Math.min(i + 12, projected.length); j++) {
          const b = projected[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < baseR * 0.36) {
            const alpha = (1 - dist / (baseR * 0.36)) * 0.24;
            ctx.strokeStyle = `rgba(223, 255, 0, ${alpha})`;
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
        const alpha = Math.max(0.14, Math.min(0.96, depth * 0.96));
        ctx.fillStyle = pt.whiteMix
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
  }, [aiState, compact]);

  return (
    <div
      onClick={onInteract}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
          y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
          active: true,
        };
      }}
      onMouseLeave={() => {
        pointerRef.current = { x: 0, y: 0, active: false };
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
// REACTIVE VOICE WAVEFORM BARS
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

// ============================================================================
// COMPETENCY RADAR SVG (NEON YELLOW + WHITE COMPARISON OVERLAY)
// ============================================================================

const CompetencyRadar = ({ competencies, compareCompetencies = null }) => {
  const size = 232;
  const center = size / 2;
  const radius = 78;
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
    <svg viewBox={`0 0 ${size} ${size}`} className="w-full max-w-[255px] mx-auto overflow-visible">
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
          stroke="#242424"
          strokeWidth="1"
        />
      ))}

      {competencies.map((c, i) => {
        const outer = getPt(i, competencies.length, 1);
        const labelPt = getPt(i, competencies.length, 1.24);
        return (
          <g key={c.label}>
            <line x1={center} y1={center} x2={outer.x} y2={outer.y} stroke="#242424" strokeWidth="1" />
            <text
              x={labelPt.x}
              y={labelPt.y}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#A1A1AA"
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
          fill="#FFFFFF"
          fillOpacity="0.08"
          stroke="#FFFFFF"
          strokeOpacity="0.6"
          strokeWidth="1.4"
          strokeDasharray="4 3"
        />
      )}

      <polygon
        points={mainPoly}
        fill={PALETTE.volt}
        fillOpacity="0.16"
        stroke={PALETTE.volt}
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
            fill={PALETTE.black}
            stroke={PALETTE.volt}
            strokeWidth="2"
          />
        );
      })}
    </svg>
  );
};

// ============================================================================
// CONTEXT-AWARE AI FOLLOW-UP GENERATOR
// ============================================================================

function evaluateAndFollowUp(answer, roleKey, styleId) {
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
  ].filter((kw) => lower.includes(kw));

  const rubric = {
    clarity: detailed ? 'Structured & Evidence-Backed' : 'Concise — Add Specific Example',
    depth: detected.length >= 2 ? 'Strong Role-Specific Grounding' : 'Baseline — Probing Deeper',
    alignment: styleId === 'coach' ? 'Practice Feedback Active' : 'Mapped to Role Criteria',
    tags: [
      ...(detected.length ? detected.slice(0, 3).map((t) => t.toUpperCase()) : ['ROLE-CONTEXT']),
      'TRANSCRIPT-LINKED',
      'HUMAN-REVIEW',
    ],
  };

  if (styleId === 'coach') {
    return {
      reply: detailed
        ? `Strong structure${detected.length ? ` — highlighting ${detected.slice(0, 2).join(' and ')} immediately adds credibility` : ''}. To elevate this answer further, try quantifying the impact or explaining what alternative you ruled out. Ready for a sharper follow-up?`
        : 'Good opening direction. In an interview, aim to frame your context, the technical or collaborative choice you made, and the outcome. Want to expand on the toughest trade-off you faced?',
      rubric,
    };
  }

  if (roleKey === 'frontend') {
    return {
      reply: detailed
        ? `Clear diagnosis${detected.length ? ` around ${detected.slice(0, 2).join(' and ')}` : ''}. Following up on that: how would you build automated guardrails so future pull requests don’t quietly reintroduce rendering bottlenecks?`
        : 'Thanks for outlining that approach. Could you walk through one concrete rendering bottleneck you profiled and how you verified the fix?',
      rubric,
    };
  }

  if (roleKey === 'backend') {
    return {
      reply: detailed
        ? `Solid architectural framing${detected.length ? ` using ${detected.slice(0, 2).join(' and ')}` : ''}. One context-aware follow-up: if downstream consumers stall while retries keep arriving, how do you prevent queue backpressure from degrading ingress availability?`
        : 'Good start. Let’s go deeper: how would you design the idempotency key storage and expiry strategy under burst load?',
      rubric,
    };
  }

  return {
    reply: detailed
      ? 'I appreciate how cleanly you grounded that trade-off in customer impact. As a follow-up: when a senior stakeholder still challenged the phased scope, how did you secure lasting buy-in?'
      : 'Helpful context. Could you share the specific trade-off you proposed and how you confirmed both teams felt aligned after launch?',
    rubric,
  };
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Navigation, Voice & Demo Modal State
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [demoOpen, setDemoOpen] = useState(false);
  const [demoDone, setDemoDone] = useState(false);
  const [demoForm, setDemoForm] = useState({
    name: '',
    email: '',
    company: '',
    focus: 'Enterprise Hiring Automation',
  });
  const [toast, setToast] = useState(null);

  // Section 01: Hero Interactive Console State
  const [heroMode, setHeroMode] = useState('voice'); // 'voice' | 'pipeline'
  const [selectedHeroRow, setSelectedHeroRow] = useState(0);
  const [approvedHeroIds, setApprovedHeroIds] = useState({ 'REQ-401': true });

  // Section 04: Interactive 6-Stage Hiring Journey State
  const [stageIdx, setStageIdx] = useState(0);
  const [autoAdvance, setAutoAdvance] = useState(true);

  // Section 05: Live Interactive Voice & Text AI Interviewer State
  const [roleTrack, setRoleTrack] = useState('frontend');
  const [interviewStyle, setInterviewStyle] = useState('balanced');
  const [aiState, setAiState] = useState('idle'); // 'idle' | 'listening' | 'thinking' | 'speaking'
  const [userInput, setUserInput] = useState('');
  const [messages, setMessages] = useState([
    { id: 'welcome-0', role: 'ai', text: INTERVIEW_ROLES.frontend.opening },
  ]);
  const [report, setReport] = useState({
    clarity: 'Awaiting candidate response',
    depth: 'Resume-aware rubric active',
    alignment: 'Predefined criteria loaded',
    tags: ['RESUME-AWARE', 'VOICE-READY', 'HUMAN-REVIEW'],
  });

  // Section 06: Candidate Intelligence & Blind Review State
  const [intelId, setIntelId] = useState('profile-a');
  const [overlayCompare, setOverlayCompare] = useState(true);
  const [blindReview, setBlindReview] = useState(false);

  // Refs
  const navRef = useRef(null);
  const inputRef = useRef(null);
  const chatScrollRef = useRef(null);
  const streamRef = useRef(null);
  const recognitionRef = useRef(null);

  const activeStage = JOURNEY_STAGES[stageIdx];
  const currentRole = INTERVIEW_ROLES[roleTrack];
  const activeIntel =
    INTELLIGENCE_PROFILES.find((p) => p.id === intelId) || INTELLIGENCE_PROFILES[0];
  const compareIntel = INTELLIGENCE_PROFILES.find((p) => p.id !== activeIntel.id);

  const notify = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const onDocClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  // Keyboard shortcut Ctrl+K / Cmd+K focuses the live AI interviewer
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        const el = document.querySelector('#ai-interviewer');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setTimeout(() => inputRef.current?.focus(), 450);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Gentle auto-walkthrough for the 6-stage hiring journey
  useEffect(() => {
    if (!autoAdvance) return;
    const id = setInterval(() => {
      setStageIdx((prev) => (prev + 1) % JOURNEY_STAGES.length);
    }, 5200);
    return () => clearInterval(id);
  }, [autoAdvance]);

  // Auto-scroll interview chat container
  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages, aiState]);

  // Clean up speech synthesis & timers on unmount
  useEffect(() => {
    return () => {
      if (streamRef.current) clearInterval(streamRef.current);
      try {
        window.speechSynthesis?.cancel();
      } catch {
        // Ignore
      }
    };
  }, []);

  const jumpTo = (target) => {
    setOpenDropdown(null);
    setMobileNavOpen(false);
    if (target === 'demo') {
      setDemoDone(false);
      setDemoOpen(true);
      return;
    }
    const el = document.querySelector(target);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Web Speech API voice output
  const speakAloud = useCallback(
    (text) => {
      if (!voiceEnabled) return;
      try {
        if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
          window.speechSynthesis.cancel();
          const utterance = new SpeechSynthesisUtterance(text);
          utterance.rate = 1.02;
          utterance.pitch = 1.0;
          utterance.onend = () => {
            setAiState((curr) => (curr === 'speaking' ? 'idle' : curr));
          };
          window.speechSynthesis.speak(utterance);
        }
      } catch {
        // Safe browser fallback
      }
    },
    [voiceEnabled]
  );

  // Instant Hero Voice Demo Trigger
  const handleHeroVoiceSample = () => {
    setHeroMode('voice');
    setAiState('speaking');
    const intro =
      'Hello, I am your SyncRuit AI Interviewer. I conduct structured, resume-aware interviews in real time and generate transparent evaluation reports for your hiring team.';
    if (voiceEnabled) {
      speakAloud(intro);
      notify('AI Interviewer speaking live — toggle Voice anytime in the top bar.');
    } else {
      notify('Turn Voice On in the top bar to hear the AI Interviewer speak aloud.');
    }
    setTimeout(() => {
      setAiState((curr) => (curr === 'speaking' ? 'idle' : curr));
    }, 5200);
  };

  // Reset / switch interview role or evaluator style
  const handleSwitchTrack = (nextRole, nextStyle = interviewStyle) => {
    if (streamRef.current) clearInterval(streamRef.current);
    try {
      window.speechSynthesis?.cancel();
    } catch {
      // Ignore
    }
    setRoleTrack(nextRole);
    setInterviewStyle(nextStyle);
    setAiState('idle');
    setUserInput('');
    const cfg = INTERVIEW_ROLES[nextRole];
    setMessages([{ id: `start-${Date.now()}`, role: 'ai', text: cfg.opening }]);
    setReport({
      clarity: 'Awaiting candidate response',
      depth: 'Resume-aware rubric active',
      alignment: `${cfg.label} criteria loaded`,
      tags: ['RESUME-AWARE', cfg.style.toUpperCase()],
    });
  };

  // Submit response to AI Interviewer with live streaming + voice output
  const handleSendAnswer = (raw) => {
    const clean = raw.trim();
    if (!clean || aiState === 'thinking' || aiState === 'speaking') return;

    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: 'user', text: clean }]);
    setUserInput('');
    setAiState('thinking');

    const { reply, rubric } = evaluateAndFollowUp(clean, roleTrack, interviewStyle);

    setTimeout(() => {
      setReport(rubric);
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
      }, 36);
    }, 600);
  };

  // Live microphone capture with realistic voice dictation fallback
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

    if (SpeechRec) {
      try {
        const rec = new SpeechRec();
        rec.lang = 'en-US';
        rec.interimResults = true;
        recognitionRef.current = rec;
        setAiState('listening');
        notify('Microphone active — speak your interview response now');

        rec.onresult = (event) => {
          let transcript = '';
          for (let i = 0; i < event.results.length; i++) {
            transcript += event.results[i][0].transcript;
          }
          setUserInput(transcript);
        };
        rec.onerror = () => {
          setAiState('idle');
          setUserInput(currentRole.sampleAnswer);
          notify('Mic unavailable — inserted sample voice transcript so you can test live');
        };
        rec.onend = () => setAiState('idle');
        rec.start();
        return;
      } catch {
        // Fall through to simulated live voice dictation
      }
    }

    setAiState('listening');
    notify('Simulating real-time voice transcription...');
    const words = currentRole.sampleAnswer.split(' ');
    let i = 0;
    const timer = setInterval(() => {
      i += 3;
      setUserInput(words.slice(0, i).join(' '));
      if (i >= words.length) {
        clearInterval(timer);
        setAiState('idle');
      }
    }, 85);
  };

  const handleSubmitDemo = (e) => {
    e.preventDefault();
    if (!demoForm.name.trim() || !demoForm.email.trim()) return;
    setDemoDone(true);
    notify('Demo request confirmed — our team will follow up shortly.');
  };

  return (
    <div className="min-h-screen bg-[#090909] text-white font-sans antialiased selection:bg-[#DFFF00] selection:text-[#090909] overflow-x-hidden relative">
      {/* Custom Keyframes & Architectural Grid */}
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
        .animate-fade-up {
          animation: fadeUp 0.36s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-beam {
          animation: beamSweep 2.9s ease-in-out infinite;
        }
        .architectural-grid {
          background-image:
            linear-gradient(to right, rgba(255, 255, 255, 0.028) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.028) 1px, transparent 1px);
          background-size: 48px 48px;
        }
      `}</style>

      {/* Restrained Ambient Neon-Yellow Skylight Depth */}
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

      {/* Non-intrusive Toast Feedback */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#121212]/95 backdrop-blur-xl border border-[#242424] shadow-[0_12px_40px_rgba(0,0,0,0.85)] text-xs sm:text-sm text-zinc-100 animate-fade-up max-w-md">
          <span className="w-2 h-2 rounded-full bg-[#DFFF00] shrink-0 shadow-[0_0_8px_#DFFF00]" />
          <span>{toast}</span>
        </div>
      )}

      {/* ====================================================================
          TOP NAVIGATION (CLEAN DROPDOWNS + LIVE VOICE TOGGLE + BOOK A DEMO)
      ==================================================================== */}
      <header
        ref={navRef}
        className="sticky top-0 z-40 border-b border-[#242424]/80 bg-[#090909]/85 backdrop-blur-2xl"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand Mark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 group shrink-0"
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
            <span className="text-base font-semibold tracking-tight text-white">SyncRuit</span>
          </a>

          {/* Clean Dropdown Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_DROPDOWNS.map((group) => {
              const isOpen = openDropdown === group.id;
              return (
                <div key={group.id} className="relative">
                  <button
                    type="button"
                    onClick={() => setOpenDropdown(isOpen ? null : group.id)}
                    className={`flex items-center gap-1 px-3.5 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                      isOpen ? 'text-white bg-[#171717]' : 'text-zinc-300 hover:text-white'
                    }`}
                  >
                    {group.label}
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform ${
                        isOpen ? 'rotate-180 text-[#DFFF00]' : 'text-zinc-500'
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="absolute left-0 mt-2.5 w-72 rounded-2xl bg-[#111111]/95 backdrop-blur-2xl border border-[#242424] p-2 shadow-[0_24px_64px_rgba(0,0,0,0.9)] animate-fade-up">
                      {group.items.map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => jumpTo(item.target)}
                          className="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-[#1A1A1A] transition-colors cursor-pointer group"
                        >
                          <div className="text-xs font-semibold text-white group-hover:text-[#DFFF00] transition-colors">
                            {item.label}
                          </div>
                          <div className="text-[11px] text-zinc-400 mt-0.5 leading-snug">
                            {item.desc}
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right Controls: Live Voice Toggle + Primary Neon Yellow CTA */}
          <div className="hidden md:flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                const next = !voiceEnabled;
                setVoiceEnabled(next);
                if (!next) {
                  try {
                    window.speechSynthesis?.cancel();
                  } catch {
                    // Ignore
                  }
                }
                notify(next ? 'AI Voice enabled' : 'AI Voice muted');
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                voiceEnabled
                  ? 'bg-[#DFFF00]/10 border-[#DFFF00]/40 text-[#DFFF00]'
                  : 'bg-[#141414] border-[#242424] text-zinc-400 hover:text-white'
              }`}
              title="Toggle AI Voice Responses"
            >
              {voiceEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span>{voiceEnabled ? 'Voice On' : 'Voice Off'}</span>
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

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileNavOpen(!mobileNavOpen)}
            className="md:hidden p-2 rounded-xl bg-[#141414] border border-[#242424] text-zinc-200"
            aria-label="Toggle Menu"
          >
            {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileNavOpen && (
          <div className="md:hidden border-t border-[#242424] bg-[#0D0D0D] px-4 py-4 space-y-4 animate-fade-up max-h-[82vh] overflow-y-auto">
            {NAV_DROPDOWNS.map((group) => (
              <div key={group.id} className="space-y-1.5">
                <div className="text-[11px] uppercase tracking-wider text-zinc-500 font-semibold px-2">
                  {group.label}
                </div>
                <div className="grid grid-cols-1 gap-1">
                  {group.items.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => jumpTo(item.target)}
                      className="text-left px-3 py-2 rounded-xl bg-[#141414] text-xs font-medium text-zinc-200"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setVoiceEnabled(!voiceEnabled)}
                className="flex-1 py-2.5 rounded-full border border-[#242424] text-xs font-medium text-zinc-200"
              >
                {voiceEnabled ? 'Voice On' : 'Voice Off'}
              </button>
              <button
                type="button"
                onClick={() => jumpTo('demo')}
                className="flex-1 py-2.5 rounded-full bg-[#DFFF00] text-[#090909] text-xs font-semibold"
              >
                Book a Demo
              </button>
            </div>
          </div>
        )}
      </header>

      <main id="top" className="relative z-10 architectural-grid">
        {/* ====================================================================
            01 · HERO SECTION (FLAGSHIP SPATIAL CANVAS + LIVE VOICE & PIPELINE)
        ==================================================================== */}
        <section className="pt-12 pb-16 sm:pt-20 sm:pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Narrative Column */}
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#131313] border border-[#242424] text-xs font-medium text-zinc-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#DFFF00] animate-pulse shadow-[0_0_8px_#DFFF00]" />
                  <span>Built for modern talent teams.</span>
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
                  intelligent AI.
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-2">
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
                    onClick={() => jumpTo('#hiring-journey')}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#141414] hover:bg-[#1C1C1C] border border-[#242424] hover:border-zinc-600 text-sm font-medium text-white transition-all cursor-pointer"
                  >
                    Explore the Platform
                  </button>
                </div>

                {/* Live Voice Quick Action & Candidate Secondary Link */}
                <div className="pt-3 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs text-zinc-400">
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
                    onClick={() => jumpTo('#ai-interviewer')}
                    className="inline-flex items-center gap-1 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  >
                    Practising for an interview?
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#DFFF00]" />
                  </button>
                </div>
              </div>

              {/* Right Interactive Spatial Glass Console */}
              <div id="hero-console" className="lg:col-span-6">
                <div className="relative rounded-[28px] p-[1px] bg-gradient-to-b from-[#DFFF00]/35 via-[#242424] to-[#171717] shadow-[0_30px_95px_-20px_rgba(0,0,0,0.95)]">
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
                          Hiring Dashboard
                        </button>
                      </div>
                    </div>

                    {/* Hero Mode A: Living 3D Neon-Yellow Voice AI Core */}
                    {heroMode === 'voice' ? (
                      <div className="p-5 sm:p-6 space-y-4 animate-fade-up">
                        <LivingNeuralOrb
                          aiState={aiState}
                          compact
                          onInteract={handleHeroVoiceSample}
                        />

                        <div className="rounded-2xl bg-[#141415] border border-[#242424] p-4 space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#DFFF00]">
                              <Radio className="w-3.5 h-3.5 animate-pulse" />
                              Conversational AI Interviewer
                            </span>
                            <VoiceWaveform active={aiState === 'speaking' || aiState === 'listening'} />
                          </div>
                          <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
                            “You led an event-driven ingestion refactor on your resume. How did you
                            keep retries idempotent when upstream traffic spiked?”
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
                            onClick={() => {
                              jumpTo('#ai-interviewer');
                              setTimeout(() => inputRef.current?.focus(), 550);
                            }}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#DFFF00] hover:bg-[#ecff4d] text-[#090909] text-xs font-semibold transition-colors cursor-pointer"
                          >
                            Open Full Voice Studio
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      /* Hero Mode B: Live Enterprise Recruitment Dashboard */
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
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#151515] border border-[#242424] text-[11px] text-zinc-300">
                            <Activity className="w-3 h-3 text-[#DFFF00]" />
                            Live Sync
                          </span>
                        </div>

                        <div className="space-y-2">
                          {HERO_PIPELINE_ROWS.map((row, i) => {
                            const selected = i === selectedHeroRow;
                            const approved = Boolean(approvedHeroIds[row.id]);
                            return (
                              <div
                                key={row.id}
                                onClick={() => setSelectedHeroRow(i)}
                                className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                                  selected
                                    ? 'bg-[#161618] border-[#DFFF00]/50'
                                    : 'bg-[#121213] border-[#242424] hover:border-zinc-600'
                                }`}
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <div>
                                    <div className="text-xs font-semibold text-white">
                                      {row.candidate}{' '}
                                      <span className="text-zinc-500 font-normal">· {row.role}</span>
                                    </div>
                                    <div className="text-[11px] text-zinc-400 mt-0.5">
                                      {row.summary}
                                    </div>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setApprovedHeroIds((prev) => ({
                                        ...prev,
                                        [row.id]: !prev[row.id],
                                      }));
                                      notify(
                                        approved
                                          ? `${row.candidate} returned to hiring review`
                                          : `${row.candidate} approved by hiring manager`
                                      );
                                    }}
                                    className={`px-2.5 py-1 rounded-full text-[10px] font-semibold border transition-all cursor-pointer shrink-0 ${
                                      approved
                                        ? 'bg-[#DFFF00] text-[#090909] border-[#DFFF00]'
                                        : 'bg-[#090909] text-zinc-300 border-[#242424] hover:border-[#DFFF00]/50'
                                    }`}
                                  >
                                    {approved ? 'Human Approved' : row.status}
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        <div className="pt-2 border-t border-[#242424] flex items-center justify-between text-[11px] text-zinc-400">
                          <span className="inline-flex items-center gap-1.5">
                            <UserCheck className="w-3.5 h-3.5 text-[#DFFF00]" />
                            Click any status badge to test human-in-the-loop sign-off
                          </span>
                          <button
                            type="button"
                            onClick={() => setHeroMode('voice')}
                            className="text-[#DFFF00] hover:underline font-medium cursor-pointer"
                          >
                            Voice View →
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

        {/* ====================================================================
            02 · TRUST & PLATFORM HIGHLIGHTS (ZERO UNVERIFIED CLAIMS)
        ==================================================================== */}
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

        {/* ====================================================================
            03 · THE PROBLEM WITH TRADITIONAL HIRING
        ==================================================================== */}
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
                    <h3 className="text-lg font-semibold text-white leading-snug">{prob.title}</h3>
                    <p className="text-sm text-zinc-400 mt-3 leading-relaxed">{prob.desc}</p>
                  </div>
                );
              })}
            </div>

            {/* Transition Statement Banner */}
            <div className="mt-10 rounded-3xl p-[1px] bg-gradient-to-r from-[#DFFF00]/45 via-[#242424] to-[#DFFF00]/25">
              <div className="rounded-[23px] bg-[#101011] px-6 sm:px-10 py-8 sm:py-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <p className="text-xl sm:text-2xl lg:text-[26px] font-medium tracking-tight text-white max-w-3xl leading-snug">
                  What if your recruitment process could{' '}
                  <span className="text-[#DFFF00] font-semibold">
                    think, evaluate and act intelligently?
                  </span>
                </p>
                <button
                  type="button"
                  onClick={() => jumpTo('#hiring-journey')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#19191B] hover:bg-[#242424] border border-[#242424] text-xs font-semibold text-white shrink-0 transition-all cursor-pointer self-start lg:self-auto"
                >
                  Explore the Workflow
                  <ArrowRight className="w-4 h-4 text-[#DFFF00]" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            04 · ONE PLATFORM. THE ENTIRE HIRING JOURNEY. (INTERACTIVE TIMELINE)
        ==================================================================== */}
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
                  Click any stage to inspect how SyncRuit connects application intake, AI resume
                  screening, live interviews, structured evaluation, shortlisting, and offers.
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
              {/* Left 6-Stage Timeline */}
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

              {/* Right Live Stage Inspector Panel */}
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

                  {/* Animated Neon Signal Beam */}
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

        {/* ====================================================================
            05 · MEET YOUR AI INTERVIEWER (LIVE VOICE + TEXT STUDIO)
        ==================================================================== */}
        <section id="ai-interviewer" className="py-20 sm:py-28 border-t border-[#242424]/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-8 items-end mb-10">
              <div className="lg:col-span-7 space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#DFFF00]">
                  <Radio className="w-3.5 h-3.5 animate-pulse" />
                  05 · Product Differentiation
                </div>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                  Meet Your AI Interviewer
                </h2>
                <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-2xl">
                  Speak or type directly with SyncRuit’s conversational AI interviewer. Experience
                  resume-aware questioning, context-aware follow-ups, voice synthesis, and live
                  structured reporting right here.
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    const next = !voiceEnabled;
                    setVoiceEnabled(next);
                    if (!next) {
                      try {
                        window.speechSynthesis?.cancel();
                      } catch {
                        // Ignore
                      }
                    }
                    notify(next ? 'AI Voice Output On' : 'AI Voice Output Muted');
                  }}
                  className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                    voiceEnabled
                      ? 'bg-[#DFFF00]/12 border-[#DFFF00]/45 text-[#DFFF00]'
                      : 'bg-[#141415] border-[#242424] text-zinc-300 hover:text-white'
                  }`}
                >
                  {voiceEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                  {voiceEnabled ? 'Voice On' : 'Voice Off'}
                </button>
                <button
                  type="button"
                  onClick={() => inputRef.current?.focus()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#DFFF00] hover:bg-[#ecff4d] text-[#090909] text-xs font-semibold transition-all cursor-pointer shadow-[0_0_24px_rgba(223,255,0,0.22)]"
                >
                  Experience AI Interviews
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* 5 Core Differentiator Capabilities */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-8">
              {[
                'Real-time candidate interaction',
                'Context-aware follow-up questions',
                'Role-specific technical & behavioural interviews',
                'Resume-aware questioning',
                'Structured interview reports',
              ].map((cap) => (
                <div
                  key={cap}
                  className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-[#111112] border border-[#242424]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#DFFF00] shrink-0 mt-0.5" />
                  <span className="text-xs text-zinc-200 leading-snug">{cap}</span>
                </div>
              ))}
            </div>

            {/* LIVE INTERACTIVE VOICE + NEURAL ORB STUDIO */}
            <div className="rounded-[30px] p-[1px] bg-gradient-to-b from-[#DFFF00]/40 via-[#242424] to-[#1A1A1A] shadow-[0_30px_90px_-20px_rgba(0,0,0,0.95)]">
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

                {/* Studio 3-Column Layout */}
                <div className="grid lg:grid-cols-12">
                  {/* Left: 3D Neon Neural Orb + Resume Context */}
                  <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#242424] p-5 sm:p-6 flex flex-col justify-between">
                    <div>
                      <LivingNeuralOrb
                        aiState={aiState}
                        onInteract={() => {
                          if (messages.length) {
                            const lastAi = [...messages].reverse().find((m) => m.role === 'ai');
                            if (lastAi) {
                              setAiState('speaking');
                              speakAloud(lastAi.text);
                            }
                          }
                        }}
                      />

                      <div className="mt-4 rounded-2xl bg-[#141415] border border-[#242424] p-4 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-[#DFFF00]">
                            Resume-Aware Context
                          </span>
                          <VoiceWaveform active={aiState === 'speaking' || aiState === 'listening'} />
                        </div>
                        <p className="text-xs text-zinc-300 leading-relaxed">
                          {currentRole.resumeNote}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setUserInput(currentRole.sampleAnswer)}
                        className="py-2.5 px-3 rounded-xl bg-[#171718] hover:bg-[#202022] border border-[#242424] text-xs font-medium text-zinc-200 transition-colors cursor-pointer"
                      >
                        Insert Sample Answer
                      </button>
                      <button
                        type="button"
                        onClick={handleMicToggle}
                        className={`py-2.5 px-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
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

                  {/* Center: Live Conversational Stream */}
                  <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[#242424] flex flex-col h-[440px] sm:h-[480px]">
                    <div
                      ref={chatScrollRef}
                      className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4 scroll-smooth"
                    >
                      {messages.map((m) => {
                        const isAi = m.role === 'ai';
                        return (
                          <div
                            key={m.id}
                            className={`flex flex-col animate-fade-up ${
                              isAi ? 'items-start' : 'items-end'
                            }`}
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
                          <span>Synthesising context-aware follow-up &amp; structured report...</span>
                        </div>
                      )}
                    </div>

                    {/* Input Bar with Voice Mic & Send */}
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        handleSendAnswer(userInput);
                      }}
                      className="p-4 border-t border-[#242424] bg-[#0B0B0C]"
                    >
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
                          placeholder="Type your response or tap the mic (Ctrl+K)..."
                          className="flex-1 bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none min-w-0"
                        />
                        <button
                          type="submit"
                          disabled={
                            !userInput.trim() || aiState === 'thinking' || aiState === 'speaking'
                          }
                          className="p-2 rounded-xl bg-[#DFFF00] hover:bg-[#ecff4d] disabled:opacity-30 text-[#090909] transition-all shrink-0 cursor-pointer"
                          aria-label="Send response"
                        >
                          <Send className="w-4 h-4" />
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* Right: Live Structured Evaluation Report */}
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
                          <div className="text-xs font-medium text-zinc-100 mt-1">
                            {report.clarity}
                          </div>
                        </div>
                        <div className="rounded-xl bg-[#161618] border border-[#242424] p-3">
                          <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                            Role Depth
                          </div>
                          <div className="text-xs font-medium text-zinc-100 mt-1">
                            {report.depth}
                          </div>
                        </div>
                        <div className="rounded-xl bg-[#161618] border border-[#242424] p-3">
                          <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                            Rubric Status
                          </div>
                          <div className="text-xs font-medium text-[#DFFF00] mt-1">
                            {report.alignment}
                          </div>
                        </div>
                      </div>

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

                    <div className="mt-5 pt-4 border-t border-[#242424] text-[11px] text-zinc-500 leading-relaxed">
                      Every report is formatted for human hiring manager review alongside full
                      transcript context.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            06 · INTELLIGENCE BEYOND THE RESUME (RADAR + BLIND REVIEW)
        ==================================================================== */}
        <section id="intelligence" className="py-20 sm:py-28 border-t border-[#242424]/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-10 items-center">
              {/* Left Explanation & Human Oversight Principle */}
              <div className="lg:col-span-5 space-y-6">
                <div className="text-xs font-mono uppercase tracking-widest text-[#DFFF00]">
                  06 · Product Intelligence
                </div>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                  Intelligence Beyond the Resume
                </h2>
                <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                  Resumes list job titles—not real problem-solving clarity. SyncRuit brings
                  structured, comparable evidence across skills, communication, and role alignment.
                </p>

                <ul className="space-y-3 pt-1">
                  {[
                    'Skill assessment mapped to job requirements',
                    'Communication evaluation across live responses',
                    'Role-specific competency matching',
                    'Transparent candidate comparison',
                    'Interview insights and structured reports',
                  ].map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm text-zinc-200">
                      <CheckCircle2 className="w-4 h-4 text-[#DFFF00] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div className="rounded-2xl bg-[#131314] border border-[#DFFF00]/30 p-4 sm:p-5 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#DFFF00]">
                    <UserCheck className="w-4 h-4" />
                    Human-Reviewed Decision Support
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    SyncRuit AI supports hiring decisions with structured evidence rather than
                    making unreviewable decisions on behalf of employers. Hiring teams always
                    review insights and make the final decision.
                  </p>
                </div>
              </div>

              {/* Right Interactive Candidate Comparison Workbench */}
              <div className="lg:col-span-7">
                <div className="rounded-3xl bg-[#111112] border border-[#242424] p-6 sm:p-8 shadow-2xl space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#242424]">
                    <div className="flex items-center gap-2">
                      {INTELLIGENCE_PROFILES.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setIntelId(p.id)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                            activeIntel.id === p.id
                              ? 'bg-[#DFFF00] text-[#090909] border-[#DFFF00]'
                              : 'bg-[#171718] text-zinc-300 border-[#242424] hover:border-zinc-500'
                          }`}
                        >
                          {blindReview ? p.maskedName : p.realName}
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
                        {blindReview ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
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
                        <Sliders className="w-3.5 h-3.5" />
                        Compare Overlay
                      </button>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-12 gap-6 items-center">
                    <div className="md:col-span-5">
                      <CompetencyRadar
                        competencies={activeIntel.competencies}
                        compareCompetencies={overlayCompare ? compareIntel?.competencies : null}
                      />
                      <div className="flex items-center justify-center gap-4 mt-3 text-[11px] text-zinc-400">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#DFFF00]" />
                          {blindReview ? activeIntel.maskedName : activeIntel.realName}
                        </span>
                        {overlayCompare && compareIntel && (
                          <span className="inline-flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-white/70" />
                            {blindReview ? compareIntel.maskedName : compareIntel.realName}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="md:col-span-7 space-y-4">
                      <div>
                        <div className="text-xs text-zinc-500">{activeIntel.role}</div>
                        <div className="text-base font-semibold text-white mt-0.5">
                          {blindReview ? activeIntel.maskedName : activeIntel.realName} · Insight
                          Summary
                        </div>
                      </div>

                      <div className="space-y-2.5">
                        <div className="rounded-xl bg-[#161618] border border-[#242424] p-3">
                          <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                            Competency Alignment
                          </div>
                          <div className="text-xs text-zinc-200 mt-0.5">
                            {activeIntel.resumeSignal}
                          </div>
                        </div>
                        <div className="rounded-xl bg-[#161618] border border-[#242424] p-3">
                          <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                            Communication Signal
                          </div>
                          <div className="text-xs text-zinc-200 mt-0.5">
                            {activeIntel.commSignal}
                          </div>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        {activeIntel.highlights.map((h) => (
                          <div key={h} className="flex items-start gap-2 text-xs text-zinc-300">
                            <Check className="w-3.5 h-3.5 text-[#DFFF00] shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>

                      <div className="rounded-xl bg-[#141415] border border-[#242424] px-3.5 py-2.5 text-[11px] text-zinc-400">
                        <strong className="text-white">Reviewer Note:</strong> {activeIntel.guidance}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            07 · WHY BUSINESSES CHOOSE US (ENTERPRISE VALUE)
        ==================================================================== */}
        <section id="why-us" className="py-20 sm:py-28 border-t border-[#242424]/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12 space-y-3">
              <div className="text-xs font-mono uppercase tracking-widest text-[#DFFF00]">
                07 · Enterprise Value
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                Why Businesses Choose Us
              </h2>
              <p className="text-sm sm:text-base text-zinc-400">
                Built to remove manual hiring drag while elevating structured evaluation across
                every open role.
              </p>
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
        </section>

        {/* ====================================================================
            08 · BUILT FOR COMPANIES. OPEN TO CANDIDATES. (TWO AUDIENCES)
        ==================================================================== */}
        <section id="dual-audiences" className="py-20 sm:py-28 border-t border-[#242424]/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
              <div className="text-xs font-mono uppercase tracking-widest text-[#DFFF00]">
                08 · Two Audiences. One Intelligent Core.
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                Built for Companies. Open to Candidates.
              </h2>
              <p className="text-sm sm:text-base text-zinc-400">
                B2B recruitment infrastructure first—complemented by an accessible AI practice
                experience that prepares candidates to succeed.
              </p>
            </div>

            <div className="grid lg:grid-cols-12 gap-6">
              {/* PRIMARY B2B CARD: For Enterprises */}
              <div className="lg:col-span-7 rounded-[28px] p-[1px] bg-gradient-to-br from-[#DFFF00]/55 via-[#242424] to-[#171717] shadow-2xl">
                <div className="h-full rounded-[27px] bg-[#111112] p-7 sm:p-10 flex flex-col justify-between gap-8">
                  <div className="space-y-5">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DFFF00]/12 border border-[#DFFF00]/35 text-xs font-semibold text-[#DFFF00]">
                      <Building2 className="w-3.5 h-3.5" />
                      For Enterprises · Primary Platform
                    </div>
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-semibold text-white">
                        Automate your recruitment pipeline.
                      </h3>
                      <p className="text-sm sm:text-base text-zinc-400 mt-3 leading-relaxed">
                        Streamline application management, AI resume screening, conversational
                        interviews, and transparent team shortlisting inside one unified platform.
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {['ATS', 'AI Interviews', 'Analytics', 'Hiring Workflows'].map((pill) => (
                        <span
                          key={pill}
                          className="px-3 py-1.5 rounded-full bg-[#18181A] border border-[#242424] text-xs font-medium text-zinc-200"
                        >
                          {pill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setDemoDone(false);
                        setDemoOpen(true);
                      }}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#DFFF00] hover:bg-[#ecff4d] text-[#090909] text-sm font-semibold transition-all cursor-pointer shadow-[0_0_24px_rgba(223,255,0,0.22)]"
                    >
                      Explore Enterprise
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => jumpTo('#hiring-journey')}
                      className="text-xs font-medium text-zinc-400 hover:text-white transition-colors cursor-pointer"
                    >
                      Inspect full pipeline →
                    </button>
                  </div>
                </div>
              </div>

              {/* SECONDARY PATHWAY: For Candidates */}
              <div className="lg:col-span-5 rounded-[28px] bg-[#111112] border border-[#242424] hover:border-zinc-500 transition-colors p-7 sm:p-10 flex flex-col justify-between gap-8">
                <div className="space-y-5">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#18181A] border border-[#242424] text-xs font-semibold text-zinc-200">
                    <GraduationCap className="w-3.5 h-3.5 text-[#DFFF00]" />
                    For Candidates
                  </div>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-semibold text-white">
                      Prepare smarter. Interview better.
                    </h3>
                    <p className="text-sm sm:text-base text-zinc-400 mt-3 leading-relaxed">
                      Practise real-time voice and text mock interviews, receive structured AI
                      feedback, and sharpen role-specific skills with confidence.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {['Mock Interviews', 'AI Feedback', 'Skill Assessment'].map((pill) => (
                      <span
                        key={pill}
                        className="px-3 py-1.5 rounded-full bg-[#18181A] border border-[#242424] text-xs font-medium text-zinc-300"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => {
                      handleSwitchTrack('frontend', 'coach');
                      jumpTo('#ai-interviewer');
                      setTimeout(() => inputRef.current?.focus(), 600);
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-zinc-200 text-[#090909] text-sm font-semibold transition-all cursor-pointer"
                  >
                    Start Practising
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            09 · DESIGNED TO FIT YOUR HIRING ECOSYSTEM (INTEGRATIONS)
        ==================================================================== */}
        <section id="integrations" className="py-20 sm:py-28 border-t border-[#242424]/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl space-y-3">
                <div className="text-xs font-mono uppercase tracking-widest text-[#DFFF00]">
                  09 · Integration Ecosystem
                </div>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                  Designed to Fit Your Hiring Ecosystem
                </h2>
                <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                  Connect SyncRuit cleanly into your existing recruitment stack, scheduling tools,
                  and internal APIs without disrupting established workflows.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setDemoForm((f) => ({ ...f, focus: 'ATS & API Integrations' }));
                  setDemoDone(false);
                  setDemoOpen(true);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DFFF00] hover:underline transition-colors cursor-pointer self-start md:self-auto"
              >
                Request API &amp; Connector Guide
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

              {/* Custom Enterprise Architecture Card */}
              <div className="rounded-3xl bg-[#141415] border border-[#DFFF00]/30 p-6 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#DFFF00] uppercase tracking-wider">
                    <Cpu className="w-3.5 h-3.5" />
                    Custom Workflows
                  </div>
                  <h3 className="text-base font-semibold text-white mt-2.5">
                    Tailored Enterprise Deployment
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 mt-2 leading-relaxed">
                    Configure event webhooks, custom role rubrics, and dedicated data retention
                    rules with our solutions engineering team.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setDemoDone(false);
                    setDemoOpen(true);
                  }}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#DFFF00] transition-colors cursor-pointer"
                >
                  Speak with Solutions Engineering
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            10 · ENTERPRISE-GRADE SECURITY & RESPONSIBLE AI
        ==================================================================== */}
        <section id="security" className="py-20 sm:py-28 border-t border-[#242424]/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-[32px] bg-[#111112] border border-[#242424] p-7 sm:p-12">
              <div className="max-w-2xl mb-10 space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#DFFF00]">
                  <ShieldCheck className="w-4 h-4" />
                  10 · Trust &amp; Security
                </div>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                  Enterprise-Grade Security &amp; Responsible AI
                </h2>
                <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                  Engineered around candidate privacy, granular access governance, transparent
                  evaluation, and clear human accountability.
                </p>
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
          </div>
        </section>

        {/* ====================================================================
            11 · READY TO TRANSFORM YOUR HIRING? (CYLINDER PODIUM + NEON YELLOW ARCH)
        ==================================================================== */}
        <section className="py-20 sm:py-28">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-[36px] overflow-hidden border border-[#242424] bg-[#0B0B0C] px-6 sm:px-12 pt-16 sm:pt-20 pb-24 sm:pb-28 text-center shadow-[0_32px_100px_-20px_rgba(0,0,0,0.95)]">
              {/* Architectural Neon-Yellow Arch + Cylinder Podium SVG Stage */}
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

                {/* Soft Ambient Illumination */}
                <rect x="0" y="0" width="900" height="440" fill="url(#archAmbient)" />

                {/* Iconic Neon Yellow Arch */}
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

                {/* 3D Cylinder Product Podium Base */}
                <path
                  d="M 210 365 L 210 440 L 690 440 L 690 365 Z"
                  fill="url(#podiumBody)"
                />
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

              {/* CTA Foreground Content */}
              <div className="relative z-10 max-w-2xl mx-auto space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#141415]/90 border border-[#242424] text-xs font-medium text-[#DFFF00]">
                  <Sparkles className="w-3.5 h-3.5" />
                  Ready to Transform Your Hiring?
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
                  Bring intelligence into every step of your recruitment journey.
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
                    onClick={() => {
                      jumpTo('#ai-interviewer');
                      setTimeout(() => inputRef.current?.focus(), 600);
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#141415]/90 hover:bg-[#1E1E20] border border-[#242424] text-sm font-medium text-white transition-all cursor-pointer"
                  >
                    Start Your AI Interview
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ====================================================================
          12 · FOOTER & 4-COLUMN NAVIGATION
      ==================================================================== */}
      <footer id="footer" className="relative z-10 border-t border-[#242424] bg-[#060606] pt-16 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-8 pb-12 border-b border-[#242424]/80">
            {/* Brand Column */}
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
                AI-powered recruitment automation for modern enterprises, paired with an accessible
                interview practice studio for candidates.
              </p>
              <div className="inline-flex items-center gap-2 text-xs text-[#DFFF00]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#DFFF00] animate-pulse" />
                Voice &amp; Platform Active
              </div>
            </div>

            {/* Column 1: Platform */}
            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
                Platform
              </h4>
              <ul className="space-y-2.5 text-xs text-zinc-400">
                {[
                  { label: 'AI Interviews', target: '#ai-interviewer' },
                  { label: 'Resume Screening', target: '#hiring-journey' },
                  { label: 'Candidate Evaluation', target: '#intelligence' },
                  { label: 'Hiring Automation', target: '#hiring-journey' },
                ].map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={() => jumpTo(link.target)}
                      className="hover:text-[#DFFF00] transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Company */}
            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white">Company</h4>
              <ul className="space-y-2.5 text-xs text-zinc-400">
                {[
                  { label: 'About Us', target: '#why-us' },
                  { label: 'Contact', target: 'demo' },
                  { label: 'Careers', target: '#dual-audiences' },
                  { label: 'Partners', target: '#integrations' },
                ].map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={() => jumpTo(link.target)}
                      className="hover:text-[#DFFF00] transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Resources */}
            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
                Resources
              </h4>
              <ul className="space-y-2.5 text-xs text-zinc-400">
                {[
                  { label: 'Documentation', target: '#integrations' },
                  { label: 'API Documentation', target: '#integrations' },
                  { label: 'Candidate Help', target: '#ai-interviewer' },
                  { label: 'FAQs', target: '#security' },
                ].map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={() => jumpTo(link.target)}
                      className="hover:text-[#DFFF00] transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Legal */}
            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white">Legal</h4>
              <ul className="space-y-2.5 text-xs text-zinc-400">
                {[
                  {
                    label: 'Privacy Policy',
                    msg: 'Privacy Policy details candidate data isolation and retention controls.',
                  },
                  {
                    label: 'Terms of Service',
                    msg: 'Terms of Service govern enterprise and candidate platform access.',
                  },
                  {
                    label: 'Cookie Policy',
                    msg: 'Only essential session cookies are used for platform functionality.',
                  },
                  { label: 'Security', target: '#security' },
                ].map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={() => (link.target ? jumpTo(link.target) : notify(link.msg))}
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
          INTERACTIVE BOOK A DEMO MODAL (NO NATIVE ALERTS)
      ==================================================================== */}
      {demoOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-up">
          <div className="relative w-full max-w-md rounded-3xl bg-[#111112] border border-[#242424] p-6 sm:p-7 shadow-2xl">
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
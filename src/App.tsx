"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ============================================================================
// CONSTANTS
// ============================================================================

const CTA_LINK = "#";

const tickerData = [
  "SYSTEM STATUS: NOMINAL",
  "THROUGHPUT: 14.2K REQ/S",
  "EXCEPTIONS: 2 PENDING",
  "UPTIME: 99.97%",
  "CLUSTER: EU-WEST",
  "v1.2.4 DEPLOYED",
  "PIPELINE: STATEFUL",
];

const eventLog = [
  { time: "12:01", event: "Data ingested", source: "Stripe webhook", status: "success" },
  { time: "12:02", event: "Validation failed", source: "Missing metadata field", status: "warning" },
  { time: "12:02", event: "Retry attempt 1/3", source: "Auto-retry triggered", status: "info" },
  { time: "12:03", event: "Validation passed", source: "Metadata restored", status: "success" },
  { time: "12:04", event: "State commit delayed", source: "4.2s latency spike", status: "warning" },
  { time: "12:05", event: "State committed", source: "Ledger sync complete", status: "success" },
  { time: "12:06", event: "Routed to approval", source: "Rule #14 matched", status: "success" },
];

const painPoints = [
  { label: "Revenue-critical workflows depend on Slack threads, manual checks, and tribal knowledge.", icon: "⚠" },
  { label: "Teams re-run the same decisions daily because systems cannot enforce logic.", icon: "⟳" },
  { label: "Operational visibility ends where the spreadsheet begins.", icon: "◻" },
];

const whyNowPoints = [
  { label: "AI increased complexity, not reduced it.", sub: "More models, more agents, more edge cases — but no system to govern them." },
  { label: "More tools = more fragmentation.", sub: "Every new integration creates another gap where decisions fall through." },
  { label: "Teams need systems, not scripts.", sub: "Scripts break. Systems enforce. The shift is already happening." },
];

const beforeAfter = {
  before: ["Slack threads as workflows", "Manual approval chains", "Missed alerts and edge cases", "\"Who owns this?\" chaos", "No audit trail"],
  after: ["Structured stateful flows", "Deterministic auto-routing", "Visible ownership at every step", "Exception-driven alerts", "Full execution audit trail"],
};

const ruleConfig = {
  rule: "Route high-value exceptions",
  condition: "amount > $10,000 AND source = Stripe",
  action: "Assign → Finance Lead",
  fallback: "Escalate after 15 min",
};

const systemNodes = [
  { label: "INPUTS", sub: "Stripe, API, Cron" },
  { label: "STATE ENGINE", sub: "Event pipeline" },
  { label: "RULE LAYER", sub: "Deterministic" },
  { label: "EXECUTION", sub: "Task runner" },
  { label: "AUDIT LOG", sub: "Full history" },
];

const apiEndpoints = [
  { method: "POST", path: "/workflow/execute", desc: "Trigger a workflow instance with payload", payload: '{\n  "workflow_id": "wf_8x2k",\n  "payload": {\n    "source": "stripe",\n    "amount": 12400,\n    "currency": "USD"\n  },\n  "priority": "high"\n}' },
  { method: "GET", path: "/workflow/state/:id", desc: "Query current execution state and history", payload: '{\n  "id": "wf_8x2k",\n  "state": "executing",\n  "progress": 0.72,\n  "pending_rules": 3,\n  "last_event": "12:06"\n}' },
  { method: "PUT", path: "/rules/update", desc: "Modify deterministic routing rules", payload: '{\n  "rule_id": "rl_14",\n  "condition": "amount > 10000",\n  "action": "assign",\n  "target": "finance_lead",\n  "fallback": "escalate_15m"\n}' },
];

const comparisonTable = [
  { feature: "Architecture", zapier: "Linear automations", nexus: "Stateful workflow engine" },
  { feature: "Visibility", zapier: "No system graph", nexus: "Full operational graph" },
  { feature: "Control", zapier: "Limited conditional logic", nexus: "Deterministic rules + fallbacks" },
  { feature: "Error Handling", zapier: "Retry and hope", nexus: "Exception routing + audit trail" },
  { feature: "Scale Signal", zapier: "Task-based pricing", nexus: "Unlimited event throughput" },
];

const conceptPartners = ["Arc Finance", "Helix Systems", "Vector Labs"];

const technicalSignals = [
  "Event-driven architecture",
  "Stateful workflow engine",
  "Deterministic automation rules",
  "Idempotent task execution",
];

const notForList = [
  "Simple Zapier-style automations",
  "Small teams with low workflow complexity",
  "One-off scripts and cron jobs",
];

// ============================================================================
// COMPONENTS
// ============================================================================

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {children}
    </motion.div>
  );
}

// ============================================================================
// NAVIGATION
// ============================================================================

function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#06080A]/80 backdrop-blur-md border-b border-white/6">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-linear-to-br from-[#22d3ee] to-[#06b6d4] flex items-center justify-center">
            <span className="text-[#06080A] font-bold text-sm">N</span>
          </div>
          <span className="font-heading font-bold text-lg text-[#E8ECF0]">Nexus ML</span>
          <span className="hidden sm:inline data-font text-[9px] text-[#5C6670] border border-white/10 rounded px-2 py-0.5">v1.2.4</span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          <a href="#why-now" className="text-sm text-[#8B95A1] hover:text-[#E8ECF0] transition-colors">Why Now</a>
          <a href="#system" className="text-sm text-[#8B95A1] hover:text-[#E8ECF0] transition-colors">System</a>
          <a href="#architecture" className="text-sm text-[#8B95A1] hover:text-[#E8ECF0] transition-colors">Architecture</a>
          <a href="#api" className="text-sm text-[#8B95A1] hover:text-[#E8ECF0] transition-colors">API</a>
          <a href={CTA_LINK} className="btn-primary px-5 py-2 rounded-lg text-sm">Map Your System</a>
        </div>
        <button className="md:hidden text-[#E8ECF0]" onClick={() => setMobileOpen(!mobileOpen)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>
      {mobileOpen && (
        <div className="md:hidden bg-[#06080A] border-t border-white/6 px-6 py-4 space-y-4">
          <a href="#why-now" className="block text-sm text-[#8B95A1]" onClick={() => setMobileOpen(false)}>Why Now</a>
          <a href="#system" className="block text-sm text-[#8B95A1]" onClick={() => setMobileOpen(false)}>System</a>
          <a href="#architecture" className="block text-sm text-[#8B95A1]" onClick={() => setMobileOpen(false)}>Architecture</a>
          <a href="#api" className="block text-sm text-[#8B95A1]" onClick={() => setMobileOpen(false)}>API</a>
          <a href={CTA_LINK} className="btn-primary block text-center px-5 py-2 rounded-lg text-sm">Map Your System</a>
        </div>
      )}
    </nav>
  );
}

// ============================================================================
// HERO
// ============================================================================

function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", { y: 40, opacity: 0, stagger: 0.12, duration: 1, ease: "power3.out", delay: 0.2 });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} id="hero" className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-20%,rgba(34,211,238,0.08),transparent)]" />

      <div className="relative max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-[1fr_1.1fr] gap-12 items-center">
        <div>
          <div className="hero-stagger inline-flex items-center gap-3 surface-dark rounded-full px-4 py-1.5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22d3ee] animate-pulse" />
            <span className="data-font text-[10px] font-medium text-[#22d3ee]">STATEFUL WORKFLOW ENGINE</span>
          </div>

          <h1 className="hero-stagger font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight text-[#E8ECF0]">
            Most teams don’t control their operations.
            <br />
            <span className="text-[#22d3ee]">They react to them.</span>
          </h1>

          <p className="hero-stagger mt-6 text-lg text-[#8B95A1] max-w-xl leading-relaxed">
            Nexus ML changes that. Structured flows, deterministic routing, and full audit trails — built on a stateful event pipeline. Every workflow resolves. Or it escalates. Nothing disappears.
          </p>

          <div className="hero-stagger mt-8 flex flex-col sm:flex-row gap-4">
            <a href={CTA_LINK} className="btn-primary px-8 py-4 rounded-lg text-sm text-center">Map Your System → Get a Workflow Blueprint</a>
            <a href="#architecture" className="btn-ghost px-8 py-4 rounded-lg text-sm text-center">View Architecture</a>
          </div>

          <div className="hero-stagger mt-10 flex items-center gap-6 text-xs text-[#5C6670]">
            {technicalSignals.slice(0, 3).map((signal) => (
              <span key={signal} className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-[#22d3ee]/40" />
                {signal}
              </span>
            ))}
          </div>
        </div>

        {/* Live Dashboard */}
        <div className="hero-stagger">
          <div className="surface-panel rounded-2xl p-6 relative overflow-hidden scan-line">
            {/* Phantom startup header */}
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="data-font text-[10px] text-[#5C6670]">LIVE SYSTEM STATE</p>
                <p className="font-heading text-lg font-bold text-[#E8ECF0] mt-1">Workflow Orchestration</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="animate-pulse-warning flex items-center gap-2 rounded-full border border-[#FBBF24]/30 bg-[#FBBF24]/10 px-3 py-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FBBF24]" />
                  <span className="data-font text-[9px] text-[#FBBF24]">2 EXCEPTIONS</span>
                </div>
                <div className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22d3ee] animate-pulse" />
                  <span className="data-font text-[9px] text-[#5C6670]">ONLINE</span>
                </div>
              </div>
            </div>

            {/* Phantom startup status bar */}
            <div className="flex items-center gap-4 mb-5 text-[9px] text-[#5C6670] data-font">
              <span>v1.2.4</span>
              <span className="w-px h-3 bg-white/10" />
              <span>EU-WEST</span>
              <span className="w-px h-3 bg-white/10" />
              <span>UPDATED 2M AGO</span>
              <span className="w-px h-3 bg-white/10" />
              <span className="text-[#22d3ee]/60">app.nexusml.systems</span>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-3 mb-5">
              {[
                { label: "Throughput", value: "14.2K/s", color: "#22d3ee" },
                { label: "Coverage", value: "94.7%", color: "#22d3ee" },
                { label: "Latency", value: "12ms", color: "#22d3ee" },
              ].map((m) => (
                <div key={m.label} className="rounded-xl border border-white/6 bg-white/2 p-3">
                  <p className="data-font text-[9px] text-[#5C6670]">{m.label}</p>
                  <p className="font-heading text-xl font-bold mt-1" style={{ color: m.color }}>{m.value}</p>
                </div>
              ))}
            </div>

            {/* Exception Alert */}
            <div className="rounded-xl border border-[#FBBF24]/20 bg-[#FBBF24]/5 p-3 mb-5 flex items-center gap-3">
              <span className="text-[#FBBF24] text-sm">⚠</span>
              <div>
                <p className="text-xs font-medium text-[#FBBF24]">Manual review required</p>
                <p className="text-[10px] text-[#8B95A1] mt-0.5">Route: High-value exception → missing metadata field</p>
              </div>
            </div>

            {/* Micro-Timeline with messy data */}
            <div className="space-y-0">
              <p className="data-font text-[9px] text-[#5C6670] mb-3">EXECUTION LOG</p>
              {eventLog.map((log, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + i * 0.25, duration: 0.4 }}
                  className="flex items-start gap-3 py-1.5 border-b border-white/4 last:border-0"
                >
                  <span className="data-font text-[10px] text-[#5C6670] w-12 shrink-0">{log.time}</span>
                  <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${log.status === "success" ? "bg-[#22d3ee]" : log.status === "warning" ? "bg-[#FBBF24]" : "bg-[#8B95A1]"}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-[#E8ECF0]">{log.event}</p>
                    <p className="text-[10px] text-[#5C6670]">{log.source}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// TICKER
// ============================================================================

function Ticker() {
  const items = [...tickerData, ...tickerData, ...tickerData];
  return (
    <div className="border-y border-white/6 bg-white/1 py-3 overflow-hidden whitespace-nowrap">
      <div className="animate-marquee gap-12 pr-12">
        {items.map((item, i) => (
          <span key={i} className="data-font text-[10px] text-[#5C6670] inline-flex items-center gap-3 mr-12">
            <span>{item}</span>
            <span className="text-white/10">│</span>
          </span>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// WHY NOW?
// ============================================================================

function WhyNowSection() {
  return (
    <section id="why-now" className="section-divider py-24 md:py-32 bg-[#06080A]">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <div className="max-w-3xl">
            <span className="data-font text-[10px] font-medium text-[#22d3ee] mb-4 block">WHY NOW</span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-[#E8ECF0] leading-tight">
              The shift from automation to orchestration is already happening.
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {whyNowPoints.map((point, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="surface-dark rounded-xl p-6 h-full">
                <p className="text-[#E8ECF0] font-semibold leading-snug mb-3">{point.label}</p>
                <p className="text-[#5C6670] text-sm leading-relaxed">{point.sub}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// PROBLEM
// ============================================================================

function ProblemSection() {
  return (
    <section id="problem" className="py-24 md:py-32 bg-[#080B0E]">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <div className="max-w-3xl">
            <span className="data-font text-[10px] font-medium text-[#FBBF24] mb-4 block">THE PROBLEM</span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-[#E8ECF0] leading-tight">
              Operations are too important to run on hope, habit, and Slack threads.
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {painPoints.map((point, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="surface-dark rounded-xl p-6 h-full">
                <span className="text-2xl mb-4 block">{point.icon}</span>
                <p className="text-[#8B95A1] leading-relaxed">{point.label}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
          <div className="mt-12 rounded-xl border border-[#22d3ee]/15 bg-[#22d3ee]/5 p-6 text-center">
            <p className="data-font text-[10px] text-[#22d3ee] mb-2">TECHNICAL SIGNAL</p>
            <p className="font-heading text-lg md:text-xl font-semibold text-[#E8ECF0]">
              Built on a stateful event pipeline with deterministic execution guarantees.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ============================================================================
// BEFORE / AFTER
// ============================================================================

function BeforeAfterSection() {
  return (
    <section className="section-divider py-24 md:py-32 bg-[#06080A]">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <div className="text-center mb-16">
            <span className="data-font text-[10px] font-medium text-[#22d3ee] mb-4 block">SYSTEM TRANSFORMATION</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-[#E8ECF0]">From chaos to deterministic control.</h2>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6">
          <Reveal>
            <div className="rounded-2xl border border-[#FF3D00]/15 bg-[#FF3D00]/5 p-8 h-full">
              <p className="data-font text-[10px] text-[#FF8A65] mb-6">BEFORE — MANUAL OPS</p>
              <div className="space-y-4">
                {beforeAfter.before.map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full border border-[#FF3D00]/30 flex items-center justify-center text-[10px] text-[#FF8A65]">✕</span>
                    <span className="text-[#8B95A1]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="rounded-2xl border border-[#22d3ee]/15 bg-[#22d3ee]/5 p-8 h-full">
              <p className="data-font text-[10px] text-[#22d3ee] mb-6">AFTER — NEXUS ML</p>
              <div className="space-y-4">
                {beforeAfter.after.map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full border border-[#22d3ee]/30 bg-[#22d3ee]/10 flex items-center justify-center text-[10px] text-[#22d3ee]">✓</span>
                    <span className="text-[#E8ECF0]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// SYSTEM DIAGRAM
// ============================================================================

function SystemDiagramSection() {
  return (
    <section className="py-24 md:py-32 bg-[#080B0E]">
      <div className="max-w-5xl mx-auto px-6">
        <Reveal>
          <div className="text-center mb-12">
            <span className="data-font text-[10px] font-medium text-[#22d3ee] mb-4 block">MENTAL MODEL</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-[#E8ECF0] mb-4">How the system resolves.</h2>
            <p className="text-[#8B95A1] max-w-lg mx-auto">Every event enters. Every event resolves or escalates. Nothing disappears.</p>
          </div>
        </Reveal>

        <Reveal>
          <div className="flex items-center justify-center gap-2 flex-wrap md:flex-nowrap">
            {systemNodes.map((node, i) => (
              <div key={node.label} className="flex items-center gap-2">
                <div className="surface-dark rounded-xl px-4 py-4 text-center min-w-[90px] md:min-w-[110px] animate-glow">
                  <p className="data-font text-[9px] md:text-[10px] text-[#22d3ee]">{node.label}</p>
                  <p className="text-[9px] text-[#5C6670] mt-1">{node.sub}</p>
                </div>
                {i < systemNodes.length - 1 && (
                  <span className="text-[#22d3ee]/30 text-lg animate-flow hidden md:inline">→</span>
                )}
                {i < systemNodes.length - 1 && (
                  <span className="text-[#22d3ee]/30 text-sm animate-flow md:hidden block">↓</span>
                )}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ============================================================================
// RULE BUILDER
// ============================================================================

function SystemSection() {
  return (
    <section id="system" className="section-divider py-24 md:py-32 bg-[#06080A]">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <div className="text-center mb-16">
            <span className="data-font text-[10px] font-medium text-[#22d3ee] mb-4 block">CONFIGURATION DEPTH</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-[#E8ECF0] mb-4">Every workflow resolves. Or it escalates.</h2>
            <p className="text-[#8B95A1] max-w-xl mx-auto">Define the rules. The system enforces them. Every exception is routed, every state is tracked.</p>
          </div>
        </Reveal>

        <Reveal>
          <div className="surface-panel rounded-2xl p-8 max-w-2xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-[#22d3ee]/10 flex items-center justify-center">
                <span className="text-[#22d3ee] text-sm">⚙</span>
              </div>
              <div>
                <p className="data-font text-[10px] text-[#5C6670]">RULE ENGINE</p>
                <p className="font-heading text-sm font-semibold text-[#E8ECF0]">Active Configuration</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl border border-white/6 bg-white/2 p-4">
                <p className="data-font text-[9px] text-[#5C6670] mb-1">RULE</p>
                <p className="text-[#E8ECF0] font-medium">{ruleConfig.rule}</p>
              </div>
              <div className="rounded-xl border border-white/6 bg-white/2 p-4">
                <p className="data-font text-[9px] text-[#5C6670] mb-1">CONDITION</p>
                <p className="text-[#22d3ee] font-mono text-sm">{ruleConfig.condition}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl border border-white/6 bg-white/2 p-4">
                  <p className="data-font text-[9px] text-[#5C6670] mb-1">ACTION</p>
                  <p className="text-[#E8ECF0] text-sm">{ruleConfig.action}</p>
                </div>
                <div className="rounded-xl border border-[#FBBF24]/15 bg-[#FBBF24]/5 p-4">
                  <p className="data-font text-[9px] text-[#FBBF24] mb-1">FALLBACK</p>
                  <p className="text-[#E8ECF0] text-sm">{ruleConfig.fallback}</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ============================================================================
// WHY NOT ZAPIER?
// ============================================================================

function ComparisonSection() {
  return (
    <section className="py-24 md:py-32 bg-[#080B0E]">
      <div className="max-w-4xl mx-auto px-6">
        <Reveal>
          <div className="text-center mb-16">
            <span className="data-font text-[10px] font-medium text-[#FBBF24] mb-4 block">POSITIONING</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-[#E8ECF0]">Why not Zapier?</h2>
            <p className="mt-4 text-xl text-[#8B95A1]">
              Zapier automates tasks. <span className="text-[#22d3ee] font-semibold">Nexus ML runs systems.</span>
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="surface-dark rounded-2xl overflow-hidden">
            <div className="grid grid-cols-3 gap-0 text-sm">
              <div className="p-4 border-b border-white/6 data-font text-[10px] text-[#5C6670]">FEATURE</div>
              <div className="p-4 border-b border-white/6 data-font text-[10px] text-[#8B95A1] text-center">ZAPIER</div>
              <div className="p-4 border-b border-white/6 data-font text-[10px] text-[#22d3ee] text-center">NEXUS ML</div>
            </div>
            {comparisonTable.map((row, i) => (
              <div key={i} className="grid grid-cols-3 gap-0 text-sm border-b border-white/4 last:border-0">
                <div className="p-4 text-[#E8ECF0] font-medium">{row.feature}</div>
                <div className="p-4 text-[#5C6670] text-center">{row.zapier}</div>
                <div className="p-4 text-[#22d3ee] text-center">{row.nexus}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ============================================================================
// ARCHITECTURE + TRUST + CASE STUDY
// ============================================================================

function ArchitectureSection() {
  return (
    <section id="architecture" className="section-divider py-24 md:py-32 bg-[#06080A]">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <div className="text-center mb-16">
            <span className="data-font text-[10px] font-medium text-[#22d3ee] mb-4 block">ARCHITECTURE</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-[#E8ECF0] mb-4">Engineered for operational seriousness.</h2>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {technicalSignals.map((signal, i) => (
            <Reveal key={signal} delay={i * 0.08}>
              <div className="surface-dark rounded-xl p-5 flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#22d3ee]/10 flex items-center justify-center shrink-0">
                  <span className="text-[#22d3ee] text-sm">◈</span>
                </div>
                <div>
                  <p className="font-heading font-semibold text-[#E8ECF0]">{signal}</p>
                  <p className="text-xs text-[#5C6670] mt-1">Designed for teams that cannot afford silent failures.</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Case Study Anchor */}
        <Reveal>
          <div className="rounded-2xl border border-[#22d3ee]/20 bg-[#22d3ee]/5 p-8 text-center mb-12">
            <p className="data-font text-[10px] text-[#22d3ee] mb-3">CONCEPT CASE STUDY</p>
            <p className="font-heading text-2xl md:text-3xl font-bold text-[#E8ECF0] leading-snug">
              Helix Systems processes <span className="text-[#22d3ee]">1.2M workflow events/month</span> using Nexus ML.
            </p>
            <p className="mt-4 text-[#8B95A1] max-w-xl mx-auto">
              Finance team reduced manual approval handling by 37% after replacing ad-hoc chains with deterministic routing.
            </p>
          </div>
        </Reveal>

        {/* Concept Partners */}
        <Reveal>
          <div className="text-center">
            <p className="data-font text-[10px] text-[#5C6670] mb-6">CONCEPT PARTNERS — ARCHITECTURE VALIDATED FOR</p>
            <div className="flex items-center justify-center gap-8 flex-wrap">
              {conceptPartners.map((partner) => (
                <div key={partner} className="surface-dark rounded-lg px-5 py-3 text-sm text-[#5C6670] font-medium">{partner}</div>
              ))}
            </div>
            <p className="mt-6 data-font text-[10px] text-[#22d3ee]">DESIGNED TO ORCHESTRATE 1.2M+ WORKFLOW EVENTS/MONTH</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ============================================================================
// API (Expandable)
// ============================================================================

function APISection() {
  const [expanded, setExpanded] = useState<number | null>(null);
  return (
    <section id="api" className="py-24 md:py-32 bg-[#080B0E]">
      <div className="max-w-3xl mx-auto px-6">
        <Reveal>
          <div className="text-center mb-12">
            <span className="data-font text-[10px] font-medium text-[#22d3ee] mb-4 block">DEVELOPER INTERFACE</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-[#E8ECF0]">Infrastructure, not just UI.</h2>
            <p className="text-[#8B95A1] mt-4">Programmatic access to every workflow state, rule, and execution.</p>
          </div>
        </Reveal>

        <Reveal>
          <div className="surface-panel rounded-2xl p-6 font-mono text-sm">
            {apiEndpoints.map((ep, i) => (
              <div key={i} className={`py-4 ${i < apiEndpoints.length - 1 ? "border-b border-white/6" : ""}`}>
                <button
                  onClick={() => setExpanded(expanded === i ? null : i)}
                  className="flex items-start gap-4 w-full text-left group"
                >
                  <span className={`data-font text-[11px] font-bold px-2 py-0.5 rounded shrink-0 ${ep.method === "POST" ? "bg-[#22d3ee]/10 text-[#22d3ee]" : ep.method === "GET" ? "bg-[#00E676]/10 text-[#00E676]" : "bg-[#FBBF24]/10 text-[#FBBF24]"}`}>{ep.method}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-[#E8ECF0]">{ep.path}</p>
                      <span className="text-[#5C6670] text-xs group-hover:text-[#22d3ee] transition-colors">{expanded === i ? "▲" : "▼"}</span>
                    </div>
                    <p className="text-[#5C6670] text-xs mt-1 font-sans">{ep.desc}</p>
                  </div>
                </button>
                <AnimatePresence>
                  {expanded === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3 ml-16 rounded-lg border border-white/6 bg-[#06080A] p-4 text-xs text-[#8B95A1] leading-relaxed relative">
                        <pre className="whitespace-pre-wrap">{ep.payload}</pre>
                        <span className="absolute bottom-3 right-3 w-2 h-4 bg-[#22d3ee] animate-blink" />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ============================================================================
// ANTI-MARKETING + FINAL CTA
// ============================================================================

function FinalSection() {
  return (
    <section className="section-divider py-24 md:py-32 bg-[#06080A] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_120%,rgba(34,211,238,0.08),transparent)]" />
      <div className="relative max-w-3xl mx-auto px-6">
        {/* Anti-marketing */}
        <Reveal>
          <div className="mb-16">
            <div className="rounded-2xl border border-white/6 bg-white/2 p-8 mb-8">
              <p className="data-font text-[10px] text-[#FF8A65] mb-4">THIS IS NOT FOR</p>
              <div className="space-y-3">
                {notForList.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <span className="w-4 h-4 rounded-full border border-[#FF8A65]/30 flex items-center justify-center text-[8px] text-[#FF8A65]">✕</span>
                    <span className="text-[#8B95A1] text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-[#22d3ee]/20 bg-[#22d3ee]/5 p-8 text-center">
              <p className="data-font text-[10px] text-[#22d3ee] mb-3">THIS IS FOR</p>
              <p className="font-heading text-2xl md:text-3xl font-bold text-[#E8ECF0] leading-snug">
                Teams running revenue-critical systems.
              </p>
            </div>
          </div>
        </Reveal>

        {/* CTA */}
        <Reveal>
          <div className="text-center">
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-[#E8ECF0] mb-6 leading-tight">
              Stop running operations on hope. Start running them on infrastructure.
            </h2>
            <p className="text-lg text-[#8B95A1] mb-10 max-w-xl mx-auto">Map your current system. Get a deterministic workflow blueprint.</p>
            <a href={CTA_LINK} className="btn-primary inline-block px-8 py-4 rounded-lg text-sm">Map Your System → Get a Workflow Blueprint</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ============================================================================
// FOOTER
// ============================================================================

function Footer() {
  return (
    <footer className="py-10 bg-[#06080A] border-t border-white/6">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-md bg-linear-to-br from-[#22d3ee] to-[#06b6d4] flex items-center justify-center">
            <span className="text-[#06080A] font-bold text-[10px]">N</span>
          </div>
          <span className="text-sm text-[#5C6670]">Nexus ML — Concept Build by Logic Forge</span>
        </div>
        <p className="text-xs text-[#5C6670]/60">© {new Date().getFullYear()} · Phantom startup concept demonstrating premium SaaS design direction</p>
      </div>
    </footer>
  );
}

// ============================================================================
// MAIN APP
// ============================================================================

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2, easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time: number) => { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
    return () => { lenis.destroy(); };
  }, []);

  return (
    <div className="min-h-screen bg-[#06080A]">
      <Navigation />
      <main>
        <HeroSection />
        <Ticker />
        <WhyNowSection />
        <ProblemSection />
        <BeforeAfterSection />
        <SystemDiagramSection />
        <SystemSection />
        <ComparisonSection />
        <ArchitectureSection />
        <APISection />
        <FinalSection />
      </main>
      <Footer />
    </div>
  );
}
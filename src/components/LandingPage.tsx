import React from 'react';
import {
  QrCode,
  Smartphone,
  BellRing,
  ShieldAlert,
  ArrowRight,
  ShieldCheck,
  AlertTriangle,
  Mail,
  Play,
  Activity,
  CheckCircle2,
  ExternalLink,
  Lock
} from 'lucide-react';
import { PITCH_STATS, PILLARS, WORKFLOW_STEPS, BENEFIT_CONSUMER, BENEFIT_MANUFACTURER } from '../data';

interface LandingPageProps {
  onLaunchDemo: () => void;
}

export default function LandingPage({ onLaunchDemo }: LandingPageProps) {
  // Helper to dynamically get the lucide icon components mapped in data.ts
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'QrCode': return <QrCode className="w-6 h-6 text-[#00E5A0]" />;
      case 'Smartphone': return <Smartphone className="w-6 h-6 text-[#00E5A0]" />;
      case 'BellRing': return <BellRing className="w-6 h-6 text-[#00E5A0]" />;
      case 'ShieldAlert': return <ShieldAlert className="w-6 h-6 text-[#00E5A0]" />;
      default: return <ShieldCheck className="w-6 h-6 text-[#00E5A0]" />;
    }
  };

  return (
    <div id="landing-page-root" className="min-h-screen bg-[#050A0E] text-[#EEF2F7] font-sans overflow-x-hidden selection:bg-[#00E5A0] selection:text-black">
      {/* Background ambient glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#00E5A0] opacity-[0.03] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[1200px] right-1/4 w-[600px] h-[600px] bg-purple-500 opacity-[0.02] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-[400px] h-[400px] bg-[#00E5A0] opacity-[0.02] rounded-full blur-[100px] pointer-events-none" />

      {/* HEADER NAVBAR */}
      <header id="landing-header" className="sticky top-0 z-50 bg-[#050A0E]/85 backdrop-blur-md border-b border-white/[0.04]">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#00E5A0] rounded-xl flex items-center justify-center shadow-lg shadow-[#00E5A0]/10">
              <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
                <rect x="3" y="3" width="4" height="10" rx="1" fill="#00140C" />
                <rect x="9" y="3" width="2" height="10" rx=".5" fill="#00140C" />
                <rect x="13" y="3" width="3" height="10" rx=".5" fill="#00140C" />
                <rect x="18" y="3" width="3" height="10" rx="1" fill="#00140C" />
                <rect x="3" y="15" width="18" height="2" rx="1" fill="#00140C" opacity=".4" />
                <rect x="3" y="19" width="10" height="2" rx="1" fill="#00140C" opacity=".4" />
              </svg>
            </div>
            <div>
              <span className="font-display text-xl font-bold tracking-tight text-white block">ScanAfrica</span>
              <span className="font-mono text-[9px] text-gray-500 uppercase tracking-widest block -mt-1">Brand Integrity Network</span>
            </div>
          </div>

          <nav id="landing-nav" className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
            <a href="#problem" className="hover:text-white transition-colors">The Crisis</a>
            <a href="#solution" className="hover:text-white transition-colors">The Solution</a>
            <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
            <a href="#benefits" className="hover:text-white transition-colors">Dual Value</a>
          </nav>

          <button
            id="header-demo-btn"
            onClick={onLaunchDemo}
            className="group relative inline-flex items-center gap-2 bg-[#00E5A0] text-[#00140C] font-semibold text-sm px-5 py-2.5 rounded-lg hover:bg-[#00B87D] transition-all duration-300 shadow-md shadow-[#00E5A0]/20"
          >
            <span>Launch Sandbox Demo</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00E5A0] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#00E5A0]"></span>
            </span>
          </button>
        </div>
      </header>

      {/* HERO SECTION */}
      <section id="hero" className="relative pt-16 pb-20 px-6 max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-[#00E5A0]/5 border border-[#00E5A0]/20 rounded-full px-4 py-1.5 mb-8">
          <Activity className="w-3.5 h-3.5 text-[#00E5A0]" />
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#00E5A0] font-semibold">Pitch Deck Interactive Preview</span>
        </div>

        <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-5xl mx-auto leading-[1.08] mb-6">
          Restoring Trust,<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E5A0] via-[#00E5A0] to-purple-400">
            One Scan at a Time
          </span>
        </h1>

        <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          An AI-powered barcode and supply chain authentication platform protecting consumers and manufacturers across Africa from counterfeit, tampered, and expired products.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
          <button
            id="hero-primary-demo-btn"
            onClick={onLaunchDemo}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#00E5A0] text-[#00140C] font-bold text-base px-8 py-4 rounded-xl hover:bg-[#00B87D] transition-all duration-300 shadow-lg shadow-[#00E5A0]/15 group hover:-translate-y-0.5"
          >
            <span>Explore Enterprise Sandbox</span>
            <Play className="w-4 h-4 fill-current group-hover:scale-110 transition-transform" />
          </button>
          <a
            href="#problem"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/[0.04] border border-white/[0.08] text-white hover:bg-white/[0.08] font-semibold text-base px-8 py-4 rounded-xl transition-all duration-300"
          >
            Analyze the Problem
          </a>
        </div>

        {/* Hero visual mock (dashboard preview) */}
        <div className="relative max-w-5xl mx-auto rounded-2xl border border-white/[0.08] bg-[#0C1219]/60 backdrop-blur-md p-2 shadow-2xl shadow-black/80 group">
          <div className="absolute inset-0 bg-gradient-to-t from-[#050A0E] via-transparent to-transparent z-10" />
          <div className="absolute inset-0 border border-white/[0.08] rounded-2xl pointer-events-none group-hover:border-[#00E5A0]/25 transition-colors duration-500" />
          <div className="rounded-xl overflow-hidden bg-[#050A0E] aspect-[16/10] flex flex-col items-center justify-center border border-white/[0.04]">
            <div className="w-full h-8 bg-[#0C1219] flex items-center gap-2 px-4 border-b border-white/[0.04]">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
              <div className="mx-auto font-mono text-[10px] text-gray-500 tracking-wider">ENTERPRISE TELEMETRY CONSOLE</div>
            </div>
            
            {/* Overlay simulation invite */}
            <div className="flex-1 w-full flex flex-col items-center justify-center p-8 text-center relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] bg-[#00E5A0] opacity-[0.05] rounded-full blur-[80px]" />
              
              <div className="relative z-10 max-w-lg">
                <div className="w-16 h-16 rounded-2xl bg-[#00E5A0]/10 border border-[#00E5A0]/20 flex items-center justify-center mx-auto mb-6">
                  <QrCode className="w-8 h-8 text-[#00E5A0]" />
                </div>
                <h3 className="font-display text-2xl font-bold text-white mb-3">Experience the Entire Pipeline</h3>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                  We built a fully interactive prototype so you can simulate both sides of the transaction: generate secure barcodes as a <strong>Manufacturer</strong>, scan and check verification states as a <strong>Consumer</strong>, view <strong>Live Alert Logs</strong>, and automatically map <strong>Counterfeit Hotspots</strong>.
                </p>
                <button
                  id="hero-inner-demo-btn"
                  onClick={onLaunchDemo}
                  className="inline-flex items-center gap-2 bg-[#00E5A0]/10 border border-[#00E5A0]/40 text-[#00E5A0] hover:bg-[#00E5A0] hover:text-black font-semibold text-sm px-6 py-3 rounded-lg transition-all duration-300"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Unseal Sandbox Sandbox</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* METRICS / STATS SECTION */}
      <section id="problem" className="py-20 border-t border-b border-white/[0.04] bg-[#0C1219]/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
              This isn't a small problem. It's a crisis.
            </h2>
            <p className="text-gray-400 text-sm">
              Static security, photocopy-able packaging, and blind distribution supply chains permit massive economic and mortal losses across the African continent.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PITCH_STATS.map((stat, i) => (
              <div
                key={i}
                className="relative bg-[#0C1219] border border-white/[0.05] hover:border-red-500/20 rounded-2xl p-8 transition-all duration-300 group hover:-translate-y-1"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-red-500 opacity-0 group-hover:opacity-[0.02] rounded-full blur-2xl transition-opacity duration-300" />
                <div className="font-display text-4xl sm:text-5xl font-extrabold text-[#00E5A0] group-hover:text-red-400 transition-colors duration-300 mb-2">
                  {stat.value}
                </div>
                <div className="font-semibold text-sm text-gray-200 mb-3">{stat.label}</div>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">{stat.description}</p>
                <div className="font-mono text-[10px] text-gray-600 border-t border-white/[0.04] pt-4 uppercase tracking-wider">
                  Source: {stat.source}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PAIN POINTS SLIDE 2 FLOW */}
      <section id="pain-points" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#00E5A0] font-bold block mb-3">Consumer Perspective</span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-8">
              Have you felt that pain?
            </h2>

            <div className="space-y-6">
              {[
                { step: "1", title: "You buy a product", desc: "You quickly scan the expiry date printed on the box. Everything looks perfectly fine." },
                { step: "2", title: "Something feels off", desc: "You open the medicine, beverage, or food later—but it smells altered, tastes off, or is completely inactive." },
                { step: "3", title: "You recheck carefully", desc: "Under bright light, you notice the printed date has been physically tampered with, wiped off, or forged." },
                { step: "4", title: "It clicks: It's a fake", desc: "The product is counterfeit. It has no chemical safety or active ingredients. You haven't just lost money—you lost trust." }
              ].map((item, index) => (
                <div key={index} className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-white/[0.04] border border-white/[0.08] text-gray-400 font-mono text-xs font-bold flex items-center justify-center flex-shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm mb-1">{item.title}</h4>
                    <p className="text-gray-400 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#0C1219] border border-white/[0.06] rounded-2xl p-8 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-[3px] bg-red-500/60" />
            <AlertTriangle className="w-10 h-10 text-red-500/80 mb-6" />
            <blockquote className="text-base font-medium text-gray-200 leading-relaxed mb-6">
              &ldquo;A pirate doesn't need to be a genius. Just copy the static barcode and regulatory registration number from a genuine product, paste them onto a fake—and it becomes indistinguishable from the real thing.&rdquo;
            </blockquote>
            <p className="text-gray-400 text-xs">
              Every package on the shelf today carries the exact same barcode. ScanAfrica replaces static barcodes with <strong className="text-[#00E5A0]">unit-level digital identities</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* INTRODUCING SCANAFRICA PILLARS */}
      <section id="solution" className="py-20 border-t border-white/[0.04] bg-[#0C1219]/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#00E5A0] font-bold block mb-3">The Platform</span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
              Introducing ScanAfrica
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              An AI-powered barcode and supply chain tracking platform giving every product a unique, verifiable identity from manufacturing to point of sale.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="bg-[#0C1219] border border-white/[0.04] rounded-2xl p-6 hover:border-[#00E5A0]/20 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-[#00E5A0]/5 border border-[#00E5A0]/15 flex items-center justify-center mb-6">
                  {getIcon(pillar.iconName)}
                </div>
                <h3 className="font-display text-base font-bold text-white mb-2">{pillar.title}</h3>
                <p className="text-gray-400 text-xs leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-20 px-6 max-w-7xl mx-auto text-center">
        <span className="font-mono text-[10px] uppercase tracking-widest text-[#00E5A0] font-bold block mb-3">Workflow Integration</span>
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-16">
          How it works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {/* Connector Line for desktop */}
          <div className="hidden md:block absolute top-14 left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-white/[0.08] to-transparent pointer-events-none" />

          {WORKFLOW_STEPS.map((step, idx) => (
            <div key={idx} className="relative flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-[#050A0E] border border-white/[0.08] flex items-center justify-center font-mono text-sm font-bold text-gray-500 mb-6 relative z-10 hover:border-[#00E5A0]/40 hover:text-[#00E5A0] transition-colors duration-300">
                {step.number}
              </div>
              <h4 className="font-display text-base font-bold text-white mb-2">{step.title}</h4>
              <p className="text-gray-400 text-xs leading-relaxed max-w-xs">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* DUAL BENEFITS (SLIDE 7) */}
      <section id="benefits" className="py-20 border-t border-b border-white/[0.04] bg-[#0C1219]/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#00E5A0] font-bold block mb-3">Enterprise Alignment</span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
              Built for both sides of the transaction
            </h2>
            <p className="text-gray-400 text-sm">
              Securing products means aligning the values of manufacturers who design them and consumers who buy them.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Consumer side */}
            <div className="bg-[#0C1219] border border-white/[0.04] rounded-2xl p-8 hover:border-gray-600/20 transition-all duration-300">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-gray-400/5 border border-gray-400/10 flex items-center justify-center">
                  <Smartphone className="w-5 h-5 text-gray-400" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">For Consumers</h3>
                  <p className="text-gray-500 text-[10px] uppercase tracking-wider">Zero-friction mobile scanner</p>
                </div>
              </div>

              <ul className="space-y-4">
                {BENEFIT_CONSUMER.map((benefit, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <CheckCircle2 className="w-4 h-4 text-gray-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300 text-sm leading-relaxed">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Manufacturer side */}
            <div className="bg-[#0C1219] border border-[#00E5A0]/10 rounded-2xl p-8 hover:border-[#00E5A0]/30 transition-all duration-300 relative shadow-lg shadow-[#00E5A0]/[0.02]">
              <div className="absolute top-0 right-0 bg-[#00E5A0]/10 border-b border-l border-[#00E5A0]/20 rounded-bl-xl px-3 py-1 font-mono text-[9px] text-[#00E5A0] font-semibold uppercase">
                Enterprise Core
              </div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-[#00E5A0]/5 border border-[#00E5A0]/10 flex items-center justify-center">
                  <QrCode className="w-5 h-5 text-[#00E5A0]" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">For Manufacturers</h3>
                  <p className="text-[#00E5A0] text-[10px] uppercase tracking-wider">Security, analytics & tracking</p>
                </div>
              </div>

              <ul className="space-y-4">
                {BENEFIT_MANUFACTURER.map((benefit, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <CheckCircle2 className="w-4 h-4 text-[#00E5A0] mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300 text-sm leading-relaxed">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER CALL TO ACTION */}
      <footer id="landing-footer" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="bg-[#0C1219]/60 border border-white/[0.05] rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden shadow-xl">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#00E5A0] opacity-[0.03] rounded-full blur-[100px]" />
          
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4 relative z-10">
            It's time African brands fought back.
          </h2>
          <p className="text-[#00E5A0] font-mono text-xs uppercase tracking-widest font-semibold mb-8 relative z-10">
            No more static products. No more silent losses.
          </p>

          <p className="text-gray-400 text-sm max-w-xl mx-auto mb-10 leading-relaxed relative z-10">
            Are you ready to protect your enterprise supply chains, track expiring inventory, and empower your customers with instant verification? Join the brand security coalition.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 relative z-10">
            <button
              id="footer-demo-btn"
              onClick={onLaunchDemo}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#00E5A0] text-[#00140C] font-bold text-base px-8 py-4 rounded-xl hover:bg-[#00B87D] transition-all duration-300"
            >
              <span>Open Simulation Sandbox</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="mailto:info.scan.africa@gmail.com"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/[0.04] border border-white/[0.08] text-white hover:bg-white/[0.08] font-semibold text-base px-8 py-4 rounded-xl transition-all duration-300"
            >
              <Mail className="w-4 h-4" />
              <span>Contact Coalition</span>
            </a>
          </div>

          <div className="border-t border-white/[0.04] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500 relative z-10">
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-white">ScanAfrica</span>
              <span>&copy; {new Date().getFullYear()} Coalition for Brand Integrity. All rights reserved.</span>
            </div>
            <div className="flex items-center gap-4">
              <a href="mailto:info.scan.africa@gmail.com" className="hover:text-white transition-colors flex items-center gap-1">
                <span>info.scan.africa@gmail.com</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

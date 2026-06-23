import { Play, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import FeatureOrbit from './FeatureOrbit';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden">
      {/* Background Neon Glow Blobs */}
      <div className="glow-blob top-10 left-[-10%] bg-accent-purple animate-pulse-slow" />
      <div className="glow-blob bottom-10 right-[-10%] bg-accent-blue animate-glow" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Text Left Column */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            {/* Tagline */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-dark-border text-xs font-medium text-accent-violet backdrop-blur-sm mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <span className="flex w-2 h-2 rounded-full bg-accent-violet animate-ping" />
              Next-Gen HR Orchestration
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-display leading-[1.1] mb-6 text-glow bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-gray-400 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              Transform Your Workforce with <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-violet via-accent-indigo to-accent-blue">AI-Powered</span> HR
            </h1>

            {/* Sub-headline */}
            <p className="text-lg text-gray-400 leading-relaxed mb-8 max-w-xl animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              Automate hiring, streamline payroll, and map employee analytics inside an intuitive, immersive workspace. Built for scaling modern enterprises.
            </p>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-4 mb-10 w-full sm:w-auto animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <button className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2">
                Start Free Trial
                <ArrowRight className="w-4 h-4" />
              </button>
              <button className="btn-secondary w-full sm:w-auto flex items-center justify-center gap-2">
                <Play className="w-4 h-4 fill-current" />
                Watch Demo
              </button>
            </div>

            {/* Social Proof Mini */}
            <div className="flex items-center gap-6 border-t border-dark-border pt-6 w-full">
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <ShieldCheck className="w-4 h-4 text-accent-indigo" />
                GDPR & SOC2 Compliant
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Zap className="w-4 h-4 text-accent-pink" />
                No Credit Card Required
              </div>
            </div>
          </div>

          {/* Visual Right Column (3D Placeholder) */}
          <div className="lg:col-span-6 w-full flex justify-center relative">
            <div className="relative w-full max-w-[520px] aspect-square rounded-3xl glass-panel glass-panel-hover p-6 flex flex-col justify-between overflow-hidden border border-white/[0.06]">
              {/* Internal glowing circle acting as placeholder */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-64 h-64 rounded-full bg-gradient-to-tr from-accent-purple/20 to-accent-blue/20 blur-3xl animate-pulse" />
              </div>

              {/* Header inside the mock widget */}
              <div className="flex justify-between items-center z-10">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="px-3 py-1 rounded-full bg-white/5 border border-dark-border text-[10px] text-gray-400">
                  nova_workspace_hub.config
                </div>
              </div>

              {/* Content / Graphic Mockup */}
              <div className="flex flex-col items-center justify-center my-auto z-10 w-full">
                <FeatureOrbit />
              </div>

              {/* Footer inside mock widget */}
              <div className="grid grid-cols-3 gap-3 border-t border-dark-border pt-4 z-10 text-left">
                <div>
                  <div className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Active Staff</div>
                  <div className="text-base font-bold text-white mt-0.5">1,248</div>
                </div>
                <div>
                  <div className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Efficiency</div>
                  <div className="text-base font-bold text-accent-violet mt-0.5">+18.4%</div>
                </div>
                <div>
                  <div className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Automation</div>
                  <div className="text-base font-bold text-accent-blue mt-0.5">92%</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

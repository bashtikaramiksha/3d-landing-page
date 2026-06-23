import { ArrowRight, Sparkles } from 'lucide-react';

export default function CallToAction() {
  return (
    <section id="cta" className="relative py-24 bg-dark-bg overflow-hidden border-t border-dark-border/40">
      {/* Glow Ambient Blobs */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <div className="w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-accent-purple/10 to-accent-indigo/15 blur-3xl animate-pulse-slow" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Glassmorphic signup panel card */}
        <div className="relative max-w-5xl mx-auto px-8 py-16 md:py-24 rounded-[36px] bg-dark-card border border-white/[0.06] backdrop-blur-md shadow-2xl overflow-hidden text-center flex flex-col items-center justify-center">
          
          {/* Subtle grid map lining inside card */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none z-0" />
          
          {/* Additional background glow circles */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-accent-purple/10 blur-2xl z-0" />

          {/* Tagline */}
          <div className="relative z-10 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-dark-border text-xs font-semibold text-accent-violet tracking-wide uppercase mb-6 backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '4s' }} />
            Start automating today
          </div>

          {/* Headline Title */}
          <h2 className="relative z-10 text-3xl sm:text-4xl md:text-5xl font-extrabold font-display leading-[1.15] mb-6 max-w-2xl text-glow bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-gray-400">
            Ready to Experience the Future of HR Management?
          </h2>

          {/* Subtitle description */}
          <p className="relative z-10 text-gray-400 text-sm md:text-base leading-relaxed mb-10 max-w-xl">
            Join hundreds of forward-thinking enterprises scaling payroll ledgers, securing biometrics check-ins, and automating location coordination with NovaHR.
          </p>

          {/* CTA Action Keys */}
          <div className="relative z-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            {/* Pulsing glow primary button */}
            <button className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2 group !py-3.5 !px-8 shadow-[0_0_30px_rgba(124,58,237,0.35)] hover:shadow-[0_0_40px_rgba(124,58,237,0.6)]">
              Get Started Free
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>
            <button className="btn-secondary w-full sm:w-auto flex items-center justify-center gap-2 !py-3.5 !px-8">
              Book Custom Demo
            </button>
          </div>

          {/* Tiny bottom guarantee */}
          <span className="relative z-10 text-[10px] text-gray-600 mt-6 uppercase tracking-widest font-semibold block">
            14-Day Trial • No Credit Card • Cancel Anytime
          </span>
        </div>
      </div>
    </section>
  );
}

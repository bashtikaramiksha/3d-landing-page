import { UserCheck, Network, Landmark, BarChart3, ArrowRight } from 'lucide-react';

const features = [
  {
    icon: UserCheck,
    title: "AI Talent Acquisition",
    description: "Automate sourcing, profile matching, and initial screenings. Screen hundreds of applicants in seconds with predictive cultural fit insights.",
    color: "from-purple-500 to-indigo-500",
    shadow: "shadow-purple-500/10"
  },
  {
    icon: Network,
    title: "Immersive Org Mapping",
    description: "Visualize team structures, resource allocation, and communication networks through scroll-reactive, orbital 3D diagrams.",
    color: "from-indigo-500 to-blue-500",
    shadow: "shadow-indigo-500/10"
  },
  {
    icon: Landmark,
    title: "Automated Global Payroll",
    description: "Execute compliant global payments across 140+ countries. Set up autonomous smart tax deductions and benefit distributions instantly.",
    color: "from-blue-500 to-pink-500",
    shadow: "shadow-blue-500/10"
  },
  {
    icon: BarChart3,
    title: "Behavioral HR Analytics",
    description: "Track employee engagement, burnout markers, and career trajectories using advanced machine learning models.",
    color: "from-pink-500 to-purple-500",
    shadow: "shadow-pink-500/10"
  }
];

export default function Features() {
  return (
    <section id="features" className="relative py-24 overflow-hidden border-t border-dark-border/50">
      {/* Background Ambience */}
      <div className="glow-blob top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent-indigo opacity-[0.08]" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="text-xs font-semibold text-accent-violet tracking-wider uppercase mb-3">
            Core capabilities
          </div>
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
            Supercharge Your HR Operations
          </h2>
          <p className="text-gray-400">
            Ditch spreadsheets and outdated databases. NovaHR integrates critical workspace intelligence tools under one lightning-fast engine.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div 
                key={idx} 
                className={`glass-panel glass-panel-hover p-8 rounded-2xl flex flex-col text-left group border border-white/[0.05] relative transition-all duration-300 ${feature.shadow}`}
              >
                {/* Glow Backdrop Layer */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-white/[0.01] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                {/* Icon Container */}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-tr ${feature.color} text-white mb-6 shadow-md transition-transform duration-300 group-hover:scale-110`}>
                  <Icon className="w-6 h-6" />
                </div>

                {/* Feature Content */}
                <h3 className="font-display font-semibold text-xl text-white mb-3 group-hover:text-glow transition-all duration-300">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-6 flex-grow">
                  {feature.description}
                </p>

                {/* Card CTA Link */}
                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-accent-indigo hover:text-white transition-colors duration-200 cursor-pointer mt-auto">
                  Learn more 
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

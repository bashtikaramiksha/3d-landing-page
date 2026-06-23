import { 
  Users, 
  CalendarCheck, 
  CreditCard, 
  TrendingUp, 
  Map, 
  Clock, 
  CheckCircle, 
  Activity, 
  ShieldCheck 
} from 'lucide-react';

export default function DashboardPreview() {
  return (
    <section id="analytics" className="relative py-24 border-t border-dark-border/40 overflow-visible bg-dark-bg">
      {/* Background Starry/Glow Atmosphere */}
      <div className="glow-blob top-1/2 left-[-15%] bg-accent-blue opacity-[0.06] animate-pulse-slow" />
      <div className="glow-blob top-1/3 right-[-15%] bg-accent-purple opacity-[0.06] animate-glow" />

      {/* Styles for isolated 3D isometric skew and transition effects */}
      <style dangerouslySetInnerHTML={{__html: `
        .perspective-container {
          perspective: 1200px;
        }
        .card-3d {
          transform: rotateX(5deg) rotateY(-6deg) rotateZ(1.2deg);
          transform-style: preserve-3d;
          transition: transform 0.5s cubic-bezier(0.25, 1, 0.5, 1), border-color 0.3s, box-shadow 0.3s, background-color 0.3s;
        }
        .card-3d:hover {
          transform: rotateX(0deg) rotateY(0deg) rotateZ(0deg) translateZ(15px) scale(1.025);
        }
        @keyframes stroke-draw {
          to { stroke-dashoffset: 0; }
        }
        .animate-draw {
          stroke-dasharray: 400;
          stroke-dashoffset: 400;
          animation: stroke-draw 2.5s ease-out forwards;
        }
      `}} />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="text-xs font-semibold text-accent-violet tracking-wider uppercase mb-3">
            Product Showcase
          </div>
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
            Unified Enterprise Dashboard
          </h2>
          <p className="text-gray-400">
            Monitor attendance verification, track sales velocity, audit compliant global payrolls, and review live routing maps inside a single dashboard.
          </p>
        </div>

        {/* Bento Grid 3D perspective wrapper */}
        <div className="perspective-container grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch w-full">
          
          {/* Card 1: Attendance Analytics (Wide, lg:col-span-8) */}
          <div className="lg:col-span-8 card-3d glass-panel rounded-3xl p-6.5 flex flex-col justify-between border-white/[0.05] hover:border-accent-purple/40 hover:shadow-accent-purple/10 hover:shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
                  <Users className="w-5.5 h-5.5" />
                </div>
                <div className="text-left">
                  <h3 className="font-display font-semibold text-base text-white">Attendance Analytics</h3>
                  <p className="text-[10px] text-gray-500">Live active staff monitoring</p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/25 text-[9px] font-bold text-purple-400 uppercase tracking-wider flex items-center gap-1.5 animate-pulse">
                <Activity className="w-3 h-3" />
                Real-Time
              </span>
            </div>

            {/* Attendance stats */}
            <div className="grid grid-cols-3 gap-4 text-left mb-6 border-b border-white/5 pb-5">
              <div>
                <span className="text-[10px] text-gray-500 uppercase tracking-wider">Attendance Rate</span>
                <div className="text-2xl font-bold text-white font-display mt-0.5">98.2%</div>
                <span className="text-[9px] text-emerald-400">+1.2% vs last month</span>
              </div>
              <div>
                <span className="text-[10px] text-gray-500 uppercase tracking-wider">Active Staff</span>
                <div className="text-2xl font-bold text-white font-display mt-0.5">482 / 500</div>
                <span className="text-[9px] text-gray-500">18 offsite/leave</span>
              </div>
              <div>
                <span className="text-[10px] text-gray-500 uppercase tracking-wider">Late Check-ins</span>
                <div className="text-2xl font-bold text-purple-400 font-display mt-0.5">4</div>
                <span className="text-[9px] text-purple-400/70">Verified reasons</span>
              </div>
            </div>

            {/* Custom Bar Chart SVG */}
            <div className="w-full h-32 flex items-end">
              <svg className="w-full h-full" viewBox="0 0 600 120" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="purple-bar-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.8"/>
                    <stop offset="100%" stopColor="#6366f1" stopOpacity="0.1"/>
                  </linearGradient>
                </defs>
                {/* Horizontal grid lines */}
                <line x1="0" y1="20" x2="600" y2="20" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                <line x1="0" y1="60" x2="600" y2="60" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                <line x1="0" y1="100" x2="600" y2="100" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                
                {/* 5 Weekly Bars (Mon - Fri) */}
                {/* Monday */}
                <rect x="40" y="25" width="40" height="95" rx="6" fill="url(#purple-bar-grad)" className="transition-all duration-300 hover:fill-accent-purple" />
                <text x="60" y="115" fill="#64748b" fontSize="9" textAnchor="middle">Mon</text>
                {/* Tuesday */}
                <rect x="160" y="15" width="40" height="105" rx="6" fill="url(#purple-bar-grad)" className="transition-all duration-300 hover:fill-accent-purple" />
                <text x="180" y="115" fill="#64748b" fontSize="9" textAnchor="middle">Tue</text>
                {/* Wednesday */}
                <rect x="280" y="30" width="40" height="90" rx="6" fill="url(#purple-bar-grad)" className="transition-all duration-300 hover:fill-accent-purple" />
                <text x="300" y="115" fill="#64748b" fontSize="9" textAnchor="middle">Wed</text>
                {/* Thursday */}
                <rect x="400" y="10" width="40" height="110" rx="6" fill="url(#purple-bar-grad)" className="transition-all duration-300 hover:fill-accent-purple" />
                <text x="420" y="115" fill="#64748b" fontSize="9" textAnchor="middle">Thu</text>
                {/* Friday */}
                <rect x="520" y="20" width="40" height="100" rx="6" fill="url(#purple-bar-grad)" className="transition-all duration-300 hover:fill-accent-purple" />
                <text x="540" y="115" fill="#64748b" fontSize="9" textAnchor="middle">Fri</text>
              </svg>
            </div>
          </div>

          {/* Card 2: Leave Status (Compact, lg:col-span-4) */}
          <div className="lg:col-span-4 card-3d glass-panel rounded-3xl p-6.5 flex flex-col justify-between border-white/[0.05] hover:border-accent-violet/40 hover:shadow-accent-violet/10 hover:shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  <CalendarCheck className="w-5.5 h-5.5" />
                </div>
                <div className="text-left">
                  <h3 className="font-display font-semibold text-base text-white">Leave Status</h3>
                  <p className="text-[10px] text-gray-500">Team availability summary</p>
                </div>
              </div>
            </div>

            {/* Circular Ring Capacity Dial */}
            <div className="relative flex items-center justify-center my-4 h-28">
              <svg className="w-28 h-28" viewBox="0 0 100 100">
                <defs>
                  <linearGradient id="amber-ring-grad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#f59e0b" />
                    <stop offset="100%" stopColor="#d97706" />
                  </linearGradient>
                </defs>
                {/* Background ring track */}
                <circle cx="50" cy="50" r="40" stroke="rgba(255,255,255,0.03)" strokeWidth="8" fill="none" />
                {/* Active progress ring */}
                <circle 
                  cx="50" 
                  cy="50" 
                  r="40" 
                  stroke="url(#amber-ring-grad)" 
                  strokeWidth="8" 
                  fill="none" 
                  strokeDasharray="251.2" 
                  strokeDashoffset={251.2 * (1 - 0.84)} 
                  strokeLinecap="round" 
                  transform="rotate(-90 50 50)"
                  className="transition-all duration-1000 ease-out"
                />
              </svg>
              {/* Central text stats */}
              <div className="absolute flex flex-col items-center">
                <span className="text-lg font-bold text-white font-display">84%</span>
                <span className="text-[8px] text-gray-500 uppercase tracking-widest">In Office</span>
              </div>
            </div>

            {/* Micro list of pending leaves */}
            <div className="flex flex-col gap-2.5 text-left text-[10px] mt-2">
              <div className="flex justify-between items-center bg-white/5 border border-white/5 rounded-lg p-2">
                <span className="text-gray-300 font-medium">John Doe (Sick)</span>
                <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[8px] font-bold">Approved</span>
              </div>
              <div className="flex justify-between items-center bg-white/5 border border-white/5 rounded-lg p-2">
                <span className="text-gray-300 font-medium">Sarah Smith (Vacation)</span>
                <span className="px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 text-[8px] font-bold">Pending</span>
              </div>
            </div>
          </div>

          {/* Card 3: Payroll Summary (Compact, lg:col-span-4) */}
          <div className="lg:col-span-4 card-3d glass-panel rounded-3xl p-6.5 flex flex-col justify-between border-white/[0.05] hover:border-accent-blue/40 hover:shadow-accent-blue/10 hover:shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <CreditCard className="w-5.5 h-5.5" />
                </div>
                <div className="text-left">
                  <h3 className="font-display font-semibold text-base text-white">Payroll Ledger</h3>
                  <p className="text-[10px] text-gray-500">Accruals and disbursements</p>
                </div>
              </div>
            </div>

            {/* Payout Numbers Info */}
            <div className="text-left my-2 border-b border-white/5 pb-4">
              <span className="text-[10px] text-gray-500 uppercase tracking-wider">Payroll Distributed</span>
              <div className="text-3xl font-extrabold text-white font-display mt-0.5">$124.5k</div>
              
              <div className="flex items-center gap-1.5 text-[9px] text-emerald-400 mt-2 bg-emerald-500/5 px-2 py-0.5 rounded border border-emerald-500/10 w-fit">
                <ShieldCheck className="w-3.5 h-3.5" />
                100% Tax Compliant
              </div>
            </div>

            {/* Micro Payroll SVG Line Chart */}
            <div className="w-full h-20">
              <svg className="w-full h-full" viewBox="0 0 200 80">
                <defs>
                  <linearGradient id="emerald-line-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.4"/>
                    <stop offset="100%" stopColor="#10b981" stopOpacity="0"/>
                  </linearGradient>
                </defs>
                {/* Gradient area */}
                <path d="M 0,80 L 0,60 Q 50,45 100,55 T 200,20 L 200,80 Z" fill="url(#emerald-line-grad)" />
                {/* Wavy line */}
                <path 
                  d="M 0,60 Q 50,45 100,55 T 200,20" 
                  fill="none" 
                  stroke="#10b981" 
                  strokeWidth="2.5" 
                  className="animate-draw"
                />
                {/* Points */}
                <circle cx="100" cy="55" r="3.5" fill="#10b981" />
                <circle cx="200" cy="20" r="3.5" fill="#10b981" />
              </svg>
            </div>
          </div>

          {/* Card 4: Sales Tracking (Medium, lg:col-span-5) */}
          <div className="lg:col-span-5 card-3d glass-panel rounded-3xl p-6.5 flex flex-col justify-between border-white/[0.05] hover:border-accent-pink/40 hover:shadow-accent-pink/10 hover:shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-pink-500/10 text-pink-400 border border-pink-500/20">
                  <TrendingUp className="w-5.5 h-5.5" />
                </div>
                <div className="text-left">
                  <h3 className="font-display font-semibold text-base text-white">Sales Velocity</h3>
                  <p className="text-[10px] text-gray-500">Field agent target mappings</p>
                </div>
              </div>
            </div>

            {/* Accrued target states */}
            <div className="grid grid-cols-2 gap-4 text-left my-2 border-b border-white/5 pb-4">
              <div>
                <span className="text-[9px] text-gray-500 uppercase tracking-wider">Revenue Accrued</span>
                <div className="text-xl font-bold text-white font-display mt-0.5">$48,200</div>
              </div>
              <div>
                <span className="text-[9px] text-gray-500 uppercase tracking-wider">Team target progress</span>
                <div className="text-xl font-bold text-pink-400 font-display mt-0.5">92% Met</div>
              </div>
            </div>

            {/* Sales custom SVG smooth wavy chart */}
            <div className="w-full h-24">
              <svg className="w-full h-full" viewBox="0 0 250 80">
                <defs>
                  <linearGradient id="pink-chart-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ec4899" stopOpacity="0.4"/>
                    <stop offset="100%" stopColor="#ec4899" stopOpacity="0"/>
                  </linearGradient>
                </defs>
                <path d="M 0,80 L 0,70 C 40,65 70,25 110,45 C 160,70 200,10 250,25 L 250,80 Z" fill="url(#pink-chart-grad)" />
                <path 
                  d="M 0,70 C 40,65 70,25 110,45 C 160,70 200,10 250,25" 
                  fill="none" 
                  stroke="#ec4899" 
                  strokeWidth="2.5" 
                  className="animate-draw"
                />
                <circle cx="110" cy="45" r="3" fill="#ec4899" />
                <circle cx="250" cy="25" r="3" fill="#ec4899" />
              </svg>
            </div>
          </div>

          {/* Card 5: Route Map Preview (Compact, lg:col-span-3) */}
          <div className="lg:col-span-3 card-3d glass-panel rounded-3xl p-6.5 flex flex-col justify-between border-white/[0.05] hover:border-accent-blue/40 hover:shadow-accent-blue/10 hover:shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  <Map className="w-5.5 h-5.5" />
                </div>
                <div className="text-left">
                  <h3 className="font-display font-semibold text-base text-white">Route Mapping</h3>
                  <p className="text-[10px] text-gray-500">Live logistics and routing</p>
                </div>
              </div>
            </div>

            {/* Map representation vector */}
            <div className="relative w-full aspect-[4/3] rounded-2xl bg-white/5 border border-white/5 overflow-hidden flex items-center justify-center my-3">
              {/* Simple background grid lines */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:10px_10px]" />
              
              {/* Stylized delivery routing SVG */}
              <svg className="w-full h-full p-2" viewBox="0 0 150 100">
                {/* Connection dotted track path */}
                <path 
                  d="M 20,70 Q 75,20 130,50" 
                  fill="none" 
                  stroke="rgba(59,130,246,0.3)" 
                  strokeWidth="2" 
                  strokeDasharray="4,4" 
                />
                
                {/* Node Beacons */}
                {/* Start node */}
                <circle cx="20" cy="70" r="10" fill="rgba(59,130,246,0.15)" />
                <circle cx="20" cy="70" r="4" fill="#3b82f6" />
                {/* Target node */}
                <circle cx="130" cy="50" r="14" fill="rgba(59,130,246,0.1)" className="animate-ping" />
                <circle cx="130" cy="50" r="4" fill="#3b82f6" />
                
                {/* Live position pin */}
                <circle cx="75" cy="40" r="3" fill="#10b981" className="animate-pulse" />
              </svg>
              
              {/* Coordinates info tag */}
              <div className="absolute bottom-1.5 left-1.5 px-2 py-0.5 rounded bg-black/60 border border-white/5 text-[7px] text-gray-400 font-mono flex items-center gap-1">
                <Clock className="w-2 h-2 text-blue-400" />
                ETA: 12m (John D.)
              </div>
            </div>

            <div className="text-[9px] text-gray-500 text-left pl-1">
              Active dispatch operations: <span className="text-white font-bold">4 routes</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

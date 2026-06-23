import { useState } from 'react';
import { 
  Clock, 
  MapPin, 
  Scan, 
  Calendar, 
  Coins, 
  Lock, 
  CheckCircle2, 
  Users, 
  Download, 
  ShieldCheck 
} from 'lucide-react';

const tabs = [
  {
    title: "Punch In / Out",
    tagline: "One-Tap Terminal",
    description: "Start or end your shift instantly. The terminal triggers secure background checks verifying location boundary and face profiles.",
    icon: Clock,
    accent: "text-purple-400 border-purple-500/20",
    glow: "rgba(124, 58, 237, 0.45)"
  },
  {
    title: "GPS Permissions",
    tagline: "Location Credentials",
    description: "Authenticate geofence access. Rest assured your coordinates are locked only at the exact moments of check-in and check-out.",
    icon: MapPin,
    accent: "text-cyan-400 border-cyan-500/20",
    glow: "rgba(34, 211, 238, 0.45)"
  },
  {
    title: "Biometric Face ID",
    tagline: "Neural Matching",
    description: "Biometric verification matches facial structure landmarks on every clock-in to completely eliminate manual timecard manipulation.",
    icon: Scan,
    accent: "text-amber-400 border-amber-500/20",
    glow: "rgba(251, 191, 36, 0.45)"
  },
  {
    title: "Leave Requests",
    tagline: "Time-Off Management",
    description: "Submit vacation, sick, or personal time-off requests, attach medical logs, and audit manager approvals in real-time.",
    icon: Calendar,
    accent: "text-rose-400 border-rose-500/20",
    glow: "rgba(251, 113, 133, 0.45)"
  },
  {
    title: "Payslip Stub Hub",
    tagline: "Financial Ledgers",
    description: "Inspect hours logged, review earnings summaries, track tax distributions, and download verified payment PDFs.",
    icon: Coins,
    accent: "text-blue-400 border-blue-500/20",
    glow: "rgba(59, 130, 246, 0.45)"
  }
];

export default function MobileAppPreview() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="mobile-app" className="relative py-24 border-t border-dark-border/40 overflow-visible bg-[#030014]">
      {/* Background Neon Ambiences */}
      <div className="glow-blob top-1/4 left-[-10%] bg-accent-purple opacity-[0.05]" />
      <div className="glow-blob bottom-1/4 right-[-10%] bg-accent-blue opacity-[0.05]" />

      <style dangerouslySetInnerHTML={{__html: `
        .phone-perspective {
          perspective: 1200px;
        }
        .phone-3d {
          transform-style: preserve-3d;
          transition: transform 0.6s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.3s;
        }
        .phone-3d.active-0 { transform: rotateX(10deg) rotateY(-16deg) rotateZ(5deg); }
        .phone-3d.active-1 { transform: rotateX(13deg) rotateY(-11deg) rotateZ(3deg) translateZ(4px); }
        .phone-3d.active-2 { transform: rotateX(7deg) rotateY(-21deg) rotateZ(6deg) translateZ(-4px); }
        .phone-3d.active-3 { transform: rotateX(14deg) rotateY(-14deg) rotateZ(4deg) translateZ(8px); }
        .phone-3d.active-4 { transform: rotateX(6deg) rotateY(-18deg) rotateZ(7deg) translateZ(-2px); }
      `}} />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="text-xs font-semibold text-accent-violet tracking-wider uppercase mb-3">
            Mobile Operations
          </div>
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
            Employee Mobile App Workspace
          </h2>
          <p className="text-gray-400">
            A secure portal inside the worker's pocket. View payslips, log location coordinates, submit leave forms, and check in securely.
          </p>
        </div>

        {/* Interactive Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Interactive Selector List */}
          <div className="lg:col-span-6 flex flex-col gap-3.5 w-full text-left order-2 lg:order-1">
            {tabs.map((tab, idx) => {
              const TabIcon = tab.icon;
              const isActive = activeTab === idx;
              return (
                <div 
                  key={idx}
                  onMouseEnter={() => setActiveTab(idx)}
                  onClick={() => setActiveTab(idx)}
                  className={`flex flex-col text-left rounded-2xl border transition-all duration-300 cursor-pointer overflow-hidden ${
                    isActive 
                      ? 'border-accent-indigo bg-white/[0.03] p-5 shadow-lg shadow-accent-purple/5 translate-x-1.5' 
                      : 'border-white/5 opacity-45 py-3 px-5 hover:opacity-80 hover:border-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg bg-white/5 transition-colors duration-300 ${isActive ? tab.accent : 'text-gray-400'}`}>
                        <TabIcon className="w-4.5 h-4.5" />
                      </div>
                      <h3 className={`font-display font-semibold transition-all duration-300 ${
                        isActive ? 'text-[14.5px] text-white' : 'text-[13px] text-gray-400'
                      }`}>
                        {tab.title}
                      </h3>
                    </div>
                    {isActive && (
                      <span className="text-[8px] font-bold text-accent-violet uppercase tracking-widest bg-accent-purple/10 px-2.5 py-0.5 rounded-full">
                        {tab.tagline}
                      </span>
                    )}
                  </div>
                  
                  <div className={`transition-all duration-500 ease-in-out overflow-hidden ${
                    isActive ? 'max-h-[100px] opacity-100 mt-2.5' : 'max-h-0 opacity-0 mt-0'
                  }`}>
                    <p className="text-[12px] text-gray-400 leading-relaxed">
                      {tab.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: 3D Smartphone Mockup */}
          <div className="lg:col-span-6 w-full flex justify-center py-4 z-10 order-1 lg:order-2">
            <div className="phone-perspective w-full max-w-[280px]">
              {/* Outer 3D Phone Shell */}
              <div 
                className={`phone-3d relative w-full aspect-[9/18.5] rounded-[44px] bg-dark-bg border-[6px] border-dark-border/80 p-3.5 overflow-hidden flex flex-col justify-between border-white/[0.05] active-${activeTab}`}
                style={{
                  boxShadow: `0 20px 50px rgba(0,0,0,0.6), 0 0 40px ${tabs[activeTab].glow}`
                }}
              >
                {/* Island notch */}
                <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-24 h-5 rounded-full bg-dark-bg border border-white/10 z-30 flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-accent-violet/40 animate-pulse mr-1" />
                  <div className="text-[7px] text-gray-500 font-bold uppercase tracking-wider">NovaOS</div>
                </div>

                {/* Ambient glow backing inside phone */}
                <div className="absolute inset-0 z-0 opacity-30 pointer-events-none flex items-center justify-center">
                  <div className="w-44 h-44 rounded-full bg-gradient-to-tr from-accent-purple/30 to-accent-indigo/30 blur-2xl" />
                </div>

                {/* Inner Screen Display View */}
                <div className="relative w-full h-full rounded-[30px] overflow-hidden flex flex-col justify-between bg-[#040212]/95 border border-white/[0.04] p-4.5 z-10">
                  
                  {/* Screen 1: Punch In/Out */}
                  <div className={`absolute inset-0 p-4.5 flex flex-col justify-between transition-all duration-500 ${
                    activeTab === 0 ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'
                  }`}>
                    <div className="text-center mt-6">
                      <span className="text-[8px] font-bold text-purple-400 uppercase tracking-widest block mb-0.5">Shift Terminal</span>
                      <h4 className="text-xs font-semibold text-white">Punch Attendance</h4>
                    </div>

                    {/* Circular Action Punch Button */}
                    <div className="relative flex items-center justify-center my-auto">
                      {/* Pulse rings */}
                      <div className="absolute w-24 h-24 rounded-full border border-purple-500/25 bg-purple-500/5 animate-ping" />
                      <div className="absolute w-20 h-20 rounded-full border border-purple-500/40 bg-purple-500/10 animate-pulse" />
                      
                      {/* Central button */}
                      <button className="relative w-16 h-16 rounded-full bg-gradient-to-tr from-accent-purple to-accent-indigo text-white flex flex-col items-center justify-center shadow-lg shadow-purple-500/30 hover:scale-105 active:scale-95 transition-transform duration-300">
                        <Clock className="w-5 h-5 mb-0.5 animate-pulse" />
                        <span className="text-[8px] font-bold uppercase tracking-widest">Punch</span>
                      </button>
                    </div>

                    <div className="text-center mb-1">
                      <div className="text-[10px] text-white font-mono">Shift: 0.00 hrs</div>
                      <div className="text-[8px] text-gray-500 mt-0.5">Not started yet</div>
                    </div>
                  </div>

                  {/* Screen 2: GPS Permissions */}
                  <div className={`absolute inset-0 p-4.5 flex flex-col justify-between transition-all duration-500 ${
                    activeTab === 1 ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'
                  }`}>
                    <div className="text-center mt-6">
                      <span className="text-[8px] font-bold text-cyan-400 uppercase tracking-widest block mb-0.5">Permissions Hub</span>
                      <h4 className="text-xs font-semibold text-white">Geo-Security Lock</h4>
                    </div>

                    {/* Mock Map with system alert */}
                    <div className="relative w-full aspect-square rounded-2xl bg-white/5 border border-white/5 overflow-hidden flex items-center justify-center my-auto p-3">
                      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:10px_10px]" />
                      <div className="w-20 h-20 rounded-full border border-cyan-500/10 bg-cyan-500/5 absolute" />
                      
                      {/* Fake Permissions Modal */}
                      <div className="relative z-10 glass-panel rounded-xl border border-white/10 p-3 text-left w-full shadow-2xl">
                        <h5 className="text-[9px] font-bold text-white flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-cyan-400" />
                          Share GPS Location?
                        </h5>
                        <p className="text-[7.5px] text-gray-400 mt-1 leading-relaxed">
                          NovaHR accesses coordinates during punch-ins to verify geofence compliance.
                        </p>
                        <div className="grid grid-cols-2 gap-1.5 mt-2.5">
                          <button className="py-1 rounded bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/35 text-[7px] font-bold text-cyan-400 text-center transition-colors">
                            Allow While Using
                          </button>
                          <button className="py-1 rounded bg-white/5 hover:bg-white/10 border border-white/5 text-[7px] font-bold text-gray-400 text-center transition-colors">
                            Don't Allow
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="px-2 py-1 rounded bg-cyan-500/5 border border-cyan-500/15 text-[7.5px] text-cyan-400 text-center mb-1">
                      GPS coordinates are never tracked in the background.
                    </div>
                  </div>

                  {/* Screen 3: Biometric Face ID */}
                  <div className={`absolute inset-0 p-4.5 flex flex-col justify-between transition-all duration-500 ${
                    activeTab === 2 ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'
                  }`}>
                    <div className="text-center mt-6">
                      <span className="text-[8px] font-bold text-amber-400 uppercase tracking-widest block mb-0.5">Biometrics Check</span>
                      <h4 className="text-xs font-semibold text-white">Neural Face Gate</h4>
                    </div>

                    {/* Camera scan wireframe box */}
                    <div className="relative w-full aspect-square rounded-2xl bg-white/5 border border-white/5 overflow-hidden flex items-center justify-center my-auto">
                      <div className="absolute top-2.5 left-2.5 border-t-2 border-l-2 border-amber-400/30 w-3.5 h-3.5" />
                      <div className="absolute top-2.5 right-2.5 border-t-2 border-r-2 border-amber-400/30 w-3.5 h-3.5" />
                      <div className="absolute bottom-2.5 left-2.5 border-b-2 border-l-2 border-amber-400/30 w-3.5 h-3.5" />
                      <div className="absolute bottom-2.5 right-2.5 border-b-2 border-r-2 border-amber-400/30 w-3.5 h-3.5" />
                      
                      <div className="w-16 h-20 rounded-full border border-dashed border-amber-500/20 flex items-center justify-center relative">
                        <div className="absolute left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_8px_rgba(245,158,11,0.8)] animate-[bounce_2.5s_infinite]" />
                        <Scan className="w-8 h-8 text-amber-500/25 animate-pulse" />
                      </div>
                    </div>

                    <div className="px-2.5 py-1.5 rounded-lg bg-amber-950/20 border border-amber-500/20 text-[8px] text-amber-400 text-center mb-1 animate-pulse">
                      Analyzing biometrics... Match: 99.4%
                    </div>
                  </div>

                  {/* Screen 4: Leave Requests */}
                  <div className={`absolute inset-0 p-4.5 flex flex-col justify-between transition-all duration-500 ${
                    activeTab === 3 ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'
                  }`}>
                    <div className="text-center mt-6">
                      <span className="text-[8px] font-bold text-rose-400 uppercase tracking-widest block mb-0.5">Time Off Forms</span>
                      <h4 className="text-xs font-semibold text-white">Leave Request</h4>
                    </div>

                    {/* Leave Request Form inputs */}
                    <div className="flex flex-col gap-2.5 my-auto text-left">
                      <div>
                        <label className="text-[7.5px] text-gray-500 uppercase tracking-wider block mb-1">Leave Category</label>
                        <div className="h-7.5 rounded-lg bg-white/5 border border-white/5 flex items-center px-2 text-[9px] text-white font-medium justify-between">
                          <span>Vacation Leave</span>
                          <span className="text-[7px] text-gray-500">▼</span>
                        </div>
                      </div>
                      <div>
                        <label className="text-[7.5px] text-gray-500 uppercase tracking-wider block mb-1">Select Dates</label>
                        <div className="h-7.5 rounded-lg bg-white/5 border border-white/5 flex items-center px-2 text-[9px] text-gray-300">
                          June 24 - June 26 (3 days)
                        </div>
                      </div>
                      <button className="h-8.5 rounded-lg bg-gradient-to-r from-rose-500 to-pink-500 text-white font-bold text-[9.5px] mt-1.5 shadow-lg shadow-rose-500/10 flex items-center justify-center">
                        Submit Leave Request
                      </button>
                    </div>

                    <div className="text-[7.5px] text-gray-600 text-center mb-1">
                      Available Balance: 14 days paid
                    </div>
                  </div>

                  {/* Screen 5: Payslip Stub Hub */}
                  <div className={`absolute inset-0 p-4.5 flex flex-col justify-between transition-all duration-500 ${
                    activeTab === 4 ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'
                  }`}>
                    <div className="text-center mt-6">
                      <span className="text-[8px] font-bold text-blue-400 uppercase tracking-widest block mb-0.5">Accrued Wage Check</span>
                      <h4 className="text-xs font-semibold text-white">Digital Pay Stub</h4>
                    </div>

                    {/* Pay stub invoice sheet */}
                    <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex flex-col gap-1.5 text-left my-auto">
                      <div className="flex justify-between items-center text-[8px] border-b border-white/5 pb-1">
                        <span className="text-gray-500">NovaHR Pay Check</span>
                        <span className="px-1.5 py-0.2 rounded bg-emerald-500/10 text-emerald-400 text-[6.5px] font-bold">PAID</span>
                      </div>
                      <div className="flex justify-between items-center text-[9px] mt-0.5">
                        <span className="text-gray-400 font-semibold">Net Payout</span>
                        <span className="text-white font-bold">$2,840.50</span>
                      </div>
                      <div className="flex justify-between items-center text-[7.5px] mt-0.5">
                        <span className="text-gray-500">Basic Wage (80h)</span>
                        <span className="text-gray-300 font-mono">$2,000.00</span>
                      </div>
                      <div className="flex justify-between items-center text-[7.5px]">
                        <span className="text-gray-500">Shift Accruals</span>
                        <span className="text-gray-300 font-mono">+$840.50</span>
                      </div>
                      <button className="h-7.5 rounded bg-blue-500/10 hover:bg-blue-500/15 border border-blue-500/30 text-blue-400 font-bold text-[8.5px] mt-1.5 flex items-center justify-center gap-1 transition-colors">
                        <Download className="w-3.5 h-3.5" />
                        Download PDF Stub
                      </button>
                    </div>

                    <div className="text-[7.5px] text-gray-500 text-center mb-1">
                      Pay Cycle: Jun 01 - Jun 15, 2026
                    </div>
                  </div>

                </div>

                {/* Bottom home indicator bar */}
                <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-24 h-1 rounded-full bg-white/20 z-30" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

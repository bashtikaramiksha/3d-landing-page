import { useState } from 'react';
import { 
  Lock, 
  MapPin, 
  Scan, 
  CheckCircle, 
  Shield, 
  Coins, 
  UserCheck, 
  Clock, 
  ArrowUpRight 
} from 'lucide-react';

const steps = [
  {
    title: "1. Secure Mobile Login",
    tagline: "Worker Authentication",
    description: "Employees initiate the workday by logging into the NovaHR secure terminal. The app conducts a background security check to authenticate credential compliance before unlocking operations.",
    icon: Lock,
    accent: "text-purple-400 border-purple-500/20"
  },
  {
    title: "2. Geofence GPS Validation",
    tagline: "Location Audit",
    description: "The platform locks coordinates and measures proximity against the office geofence. The geofence checks latitude and longitude with meter-level accuracy to verify the employee is physically present inside the designated work boundary.",
    icon: MapPin,
    accent: "text-cyan-400 border-cyan-500/20"
  },
  {
    title: "3. Biometric Face Scan",
    tagline: "Buddy-Punching Prevention",
    description: "An instant, high-speed neural face scan analyzes facial landmarks to match the user's biometric profile. This prevents identity spoofing and ensures the correct worker is logging attendance.",
    icon: Scan,
    accent: "text-amber-400 border-amber-500/20"
  },
  {
    title: "4. Successful Punch Logged",
    tagline: "Attendance Ledger Entry",
    description: "Once authenticated, verified coordinates and timestamps are recorded in the ledger. A success animation provides immediate feedback to the employee, printing a secure receipt stamp.",
    icon: CheckCircle,
    accent: "text-emerald-400 border-emerald-500/20"
  },
  {
    title: "5. Manager Dashboard Sync",
    tagline: "Presence Visualization",
    description: "The validated punch instantly syncs to the central administration panel. Managers view active team streams, resource presence indicators, and live mapping grids updated in real-time.",
    icon: Shield,
    accent: "text-rose-400 border-rose-500/20"
  },
  {
    title: "6. Ledger Payroll Compiler",
    tagline: "Accrued Wage Integration",
    description: "Attendance ledger stamps trigger immediate updates inside payroll spreadsheets. Accumulated shift hours count up and calculate salary balances automatically under compliant regulatory rules.",
    icon: Coins,
    accent: "text-blue-400 border-blue-500/20"
  }
];

export default function ScrollStory() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="attendance-flow" className="relative py-20 border-t border-dark-border/40 overflow-hidden">
      {/* Background Ambience */}
      <div className="glow-blob top-1/4 right-0 bg-accent-purple opacity-[0.05]" />
      <div className="glow-blob bottom-1/4 left-0 bg-accent-blue opacity-[0.05]" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-xs font-semibold text-accent-violet tracking-wider uppercase mb-3">
            Interactive Walkthrough
          </div>
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
            The Autonomous Attendance Journey
          </h2>
          <p className="text-gray-400 text-sm md:text-base">
            Hover or tap on each step to preview how NovaHR validates GPS coordinates, scans biometrics, and synchronizes payroll in real-time.
          </p>
        </div>

        {/* Interactive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full min-h-[580px]">
          
          {/* Left Column: Narrative Accordion Blocks (Interactive on Hover) */}
          <div className="lg:col-span-6 flex flex-col gap-3.5 w-full">
            {steps.map((step, idx) => {
              const StepIcon = step.icon;
              const isActive = activeStep === idx;
              return (
                <div 
                  key={idx}
                  onMouseEnter={() => setActiveStep(idx)}
                  onClick={() => setActiveStep(idx)}
                  className={`story-trigger flex flex-col text-left rounded-2xl border transition-all duration-300 cursor-pointer overflow-hidden ${
                    isActive 
                      ? 'border-accent-indigo bg-white/[0.03] p-5 shadow-lg shadow-accent-purple/5 translate-x-1.5' 
                      : 'border-white/5 opacity-45 py-3 px-5 hover:opacity-80 hover:border-white/10'
                  }`}
                >
                  {/* Header line inside the tab card */}
                  <div className="flex items-center justify-between w-full">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg bg-white/5 transition-colors duration-300 ${isActive ? step.accent : 'text-gray-400'}`}>
                        <StepIcon className="w-4.5 h-4.5" />
                      </div>
                      <h3 className={`font-display font-semibold transition-all duration-300 ${
                        isActive ? 'text-[14.5px] text-white' : 'text-[13px] text-gray-400'
                      }`}>
                        {step.title}
                      </h3>
                    </div>
                    {isActive && (
                      <span className="text-[8px] font-bold text-accent-violet uppercase tracking-widest bg-accent-purple/10 px-2 py-0.5 rounded-full">
                        {step.tagline}
                      </span>
                    )}
                  </div>
                  
                  {/* Expandable description body */}
                  <div className={`transition-all duration-500 ease-in-out overflow-hidden ${
                    isActive ? 'max-h-[100px] opacity-100 mt-2.5' : 'max-h-0 opacity-0 mt-0'
                  }`}>
                    <p className="text-[12px] text-gray-400 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Mobile Phone Viewport Mockup */}
          <div className="lg:col-span-6 w-full flex justify-center py-4 z-10">
            {/* Outer Device Mockup Box */}
            <div className="relative w-full max-w-[300px] aspect-[9/18.5] rounded-[44px] bg-dark-bg border-[6px] border-dark-border/80 shadow-2xl p-3.5 overflow-hidden flex flex-col justify-between border-white/[0.05]">
              {/* Dynamic Island Notch */}
              <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-28 h-5 rounded-full bg-dark-bg border border-white/10 z-30 flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-blue-500/40 animate-pulse mr-1" />
                <div className="text-[7px] text-gray-500 font-bold uppercase tracking-wider">NovaOS</div>
              </div>

              {/* Glowing Ambient Light Backdrop */}
              <div className="absolute inset-0 z-0 opacity-40 pointer-events-none flex items-center justify-center">
                <div className="w-48 h-48 rounded-full bg-gradient-to-tr from-accent-purple/30 to-accent-indigo/30 blur-3xl" />
              </div>

              {/* Inner Screen Display View */}
              <div className="relative w-full h-full rounded-[30px] overflow-hidden flex flex-col justify-between bg-[#040212]/90 border border-white/[0.04] p-4.5 z-10">
                
                {/* Visual Content State 1: Login */}
                <div className={`absolute inset-0 p-4.5 flex flex-col justify-between transition-all duration-500 flex-grow ${
                  activeStep === 0 ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'
                }`}>
                  <div className="text-center mt-6">
                    <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-2">
                      <Lock className="w-5 h-5 text-purple-400" />
                    </div>
                    <h4 className="text-xs font-semibold text-white">NovaHR Terminal</h4>
                    <p className="text-[9px] text-gray-500 mt-0.5">v2.4.8 Encrypted</p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="h-7.5 rounded-lg bg-white/5 border border-white/5 flex items-center px-2.5 text-[9px] text-gray-500">
                      User: john.doe@novahr.com
                    </div>
                    <div className="h-7.5 rounded-lg bg-white/5 border border-white/5 flex items-center px-2.5 text-[9px] text-gray-500">
                      Password: ••••••••••
                    </div>
                    <button className="h-8.5 rounded-lg bg-gradient-to-r from-accent-purple to-accent-indigo text-white font-semibold text-[10px] mt-1 shadow-lg shadow-accent-purple/20 flex items-center justify-center">
                      Sign In
                    </button>
                  </div>
                  <div className="text-[8px] text-gray-600 text-center mb-1">
                    Secured by NovaGate Encryption
                  </div>
                </div>

                {/* Visual Content State 2: GPS Validation */}
                <div className={`absolute inset-0 p-4.5 flex flex-col justify-between transition-all duration-500 ${
                  activeStep === 1 ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'
                }`}>
                  <div className="text-center mt-6">
                    <div className="text-[9px] font-bold text-cyan-400 uppercase tracking-widest flex items-center justify-center gap-1 mb-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                      Auditing Geo-Fence
                    </div>
                    <h4 className="text-xs font-semibold text-white">Locking GPS Coordinates</h4>
                  </div>
                  
                  {/* Mock Map Vector Graphic */}
                  <div className="relative w-full aspect-square rounded-2xl bg-white/5 border border-white/5 overflow-hidden flex items-center justify-center my-2">
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:14px_14px]" />
                    <div className="w-28 h-28 rounded-full border border-dashed border-cyan-500/20 bg-cyan-500/5 animate-pulse absolute flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full border border-cyan-500/40 bg-cyan-500/10 flex items-center justify-center" />
                    </div>
                    <div className="relative z-10 text-cyan-400 flex flex-col items-center">
                      <MapPin className="w-7 h-7 drop-shadow-[0_0_10px_rgba(34,211,238,0.6)] animate-bounce" />
                      <div className="h-1 w-3.5 bg-cyan-400/30 rounded-full filter blur-[1px] mt-0.5 animate-pulse" />
                    </div>
                  </div>

                  <div className="px-2.5 py-1 rounded-lg bg-cyan-950/20 border border-cyan-500/20 text-[8px] text-cyan-400 text-center mb-1">
                    Accuracy Rate: 99.8% (Inside Perimeter)
                  </div>
                </div>

                {/* Visual Content State 3: Face Scan */}
                <div className={`absolute inset-0 p-4.5 flex flex-col justify-between transition-all duration-500 ${
                  activeStep === 2 ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'
                }`}>
                  <div className="text-center mt-6">
                    <div className="text-[9px] font-bold text-amber-400 uppercase tracking-widest mb-0.5">
                      Biometric Camera
                    </div>
                    <h4 className="text-xs font-semibold text-white">Neural Face Analyzer</h4>
                  </div>
                  
                  {/* Face Silhouette Scanning UI */}
                  <div className="relative w-full aspect-square rounded-2xl bg-white/5 border border-white/5 overflow-hidden flex items-center justify-center my-2">
                    <div className="absolute top-2.5 left-2.5 border-t-2 border-l-2 border-amber-400/40 w-3 h-3" />
                    <div className="absolute top-2.5 right-2.5 border-t-2 border-r-2 border-amber-400/40 w-3 h-3" />
                    <div className="absolute bottom-2.5 left-2.5 border-b-2 border-l-2 border-amber-400/40 w-3 h-3" />
                    <div className="absolute bottom-2.5 right-2.5 border-b-2 border-r-2 border-amber-400/40 w-3 h-3" />
                    
                    <div className="w-18 h-22 rounded-full border border-dashed border-amber-500/25 flex items-center justify-center relative">
                      <div className="absolute left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_8px_rgba(245,158,11,0.8)] animate-[bounce_3s_infinite]" />
                      <UserCheck className="w-8 h-8 text-amber-500/35" />
                    </div>
                  </div>

                  <div className="px-2.5 py-1 rounded-lg bg-amber-950/20 border border-amber-500/20 text-[8px] text-amber-400 text-center mb-1 animate-pulse">
                    Scanning landmarks... Match 99.4%
                  </div>
                </div>

                {/* Visual Content State 4: Punch Success */}
                <div className={`absolute inset-0 p-4.5 flex flex-col justify-between transition-all duration-500 ${
                  activeStep === 3 ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'
                }`}>
                  <div className="text-center mt-8">
                    <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto mb-3 animate-bounce">
                      <CheckCircle className="w-8 h-8 text-emerald-400 filter drop-shadow-[0_0_8px_rgba(52,211,153,0.5)]" />
                    </div>
                    <h4 className="text-sm font-semibold text-white">Punch Recorded</h4>
                    <p className="text-[9px] text-emerald-400 mt-0.5 uppercase tracking-widest font-bold">Ledger Confirmed</p>
                  </div>
                  
                  {/* Mock Punch Card Receipt */}
                  <div className="p-3 rounded-lg bg-white/5 border border-white/5 flex flex-col gap-2 text-left my-2">
                    <div className="flex justify-between items-center text-[9px]">
                      <span className="text-gray-500">Employee ID</span>
                      <span className="text-white font-medium">EMP-2804</span>
                    </div>
                    <div className="flex justify-between items-center text-[9px]">
                      <span className="text-gray-500">Stamp In</span>
                      <span className="text-white font-semibold flex items-center gap-0.5">
                        <Clock className="w-2.5 h-2.5 text-emerald-400" />
                        08:30:14 AM
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-[9px] border-t border-white/5 pt-1.5">
                      <span className="text-gray-500">Verification</span>
                      <span className="text-emerald-400 font-bold">PASS</span>
                    </div>
                  </div>

                  <div className="text-[8px] text-gray-500 text-center mb-1">
                    Tx ID: 0x7c82...98c2 | SECURE
                  </div>
                </div>

                {/* Visual Content State 5: Manager Dashboard Sync */}
                <div className={`absolute inset-0 p-4.5 flex flex-col justify-between transition-all duration-500 ${
                  activeStep === 4 ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'
                }`}>
                  <div className="text-center mt-6">
                    <div className="text-[9px] font-bold text-rose-400 uppercase tracking-widest mb-0.5 flex items-center justify-center gap-0.5">
                      <Shield className="w-3 h-3 text-rose-400 opacity-80" />
                      Nova Admin Grid
                    </div>
                    <h4 className="text-xs font-semibold text-white">Manager Portal Live</h4>
                  </div>
                  
                  {/* Manager activity feed list mockup */}
                  <div className="flex flex-col gap-1.5 my-3">
                    <div className="text-[8px] text-gray-500 font-semibold uppercase tracking-wider text-left pl-0.5">
                      Live Presence Feeds
                    </div>
                    <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-between text-left">
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                        <div>
                          <div className="text-[8px] font-bold text-white">John Doe</div>
                          <div className="text-[6.5px] text-gray-400">Punch In • GPS Passed</div>
                        </div>
                      </div>
                      <ArrowUpRight className="w-3 h-3 text-emerald-400" />
                    </div>
                    <div className="p-2 rounded-lg bg-white/5 border border-white/5 flex items-center justify-between text-left opacity-50">
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-gray-500" />
                        <div>
                          <div className="text-[8px] font-bold text-white">Sarah Smith</div>
                          <div className="text-[6.5px] text-gray-400">Pending • Offsite</div>
                        </div>
                      </div>
                      <span className="text-[7.5px] text-gray-500">10m ago</span>
                    </div>
                  </div>

                  <div className="px-2.5 py-1 rounded-lg bg-rose-950/20 border border-rose-500/20 text-[8px] text-rose-400 text-center mb-1">
                    Team active rate is now: 94.2%
                  </div>
                </div>

                {/* Visual Content State 6: Payroll Ledger */}
                <div className={`absolute inset-0 p-4.5 flex flex-col justify-between transition-all duration-500 ${
                  activeStep === 5 ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'
                }`}>
                  <div className="text-center mt-6">
                    <div className="text-[9px] font-bold text-blue-400 uppercase tracking-widest mb-0.5 flex items-center justify-center gap-0.5">
                      <Coins className="w-3 h-3 text-blue-400" />
                      Payroll Orchestrator
                    </div>
                    <h4 className="text-xs font-semibold text-white">Wage Accrual Sync</h4>
                  </div>
                  
                  {/* Payroll numbers sheet */}
                  <div className="p-3 rounded-lg bg-white/5 border border-white/5 flex flex-col gap-1.5 text-left my-3">
                    <div className="flex justify-between items-center text-[9px]">
                      <span className="text-gray-500">Daily Log Time</span>
                      <span className="text-white font-bold flex items-center gap-0.5">
                        8.00 hrs
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-[9px]">
                      <span className="text-gray-500">Earned Accrual</span>
                      <span className="text-blue-400 font-bold font-display text-[11px]">
                        +$200.00
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-[9px] border-t border-white/5 pt-1.5">
                      <span className="text-gray-500">Compliance Audits</span>
                      <span className="px-1.5 py-0.2 rounded bg-blue-500/10 text-blue-400 text-[7px] font-bold">100% OK</span>
                    </div>
                  </div>

                  <div className="px-2.5 py-1 rounded-lg bg-blue-950/20 border border-blue-500/20 text-[8px] text-blue-400 text-center mb-1">
                    Next settlement cycle: Friday, 5 PM
                  </div>
                </div>

              </div>

              {/* Dynamic Bottom Home Bar */}
              <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-24 h-1 rounded-full bg-white/20 z-30" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

import { useState, useEffect, useRef } from 'react';
import { 
  Compass, 
  Clock, 
  MapPin, 
  CheckCircle2, 
  TrendingUp, 
  ShieldCheck, 
  User, 
  AlertCircle,
  TrendingDown
} from 'lucide-react';

const x0 = 40, y0 = 150;
const x1 = 110, y1 = 40;
const x2 = 190, y2 = 180;
const x3 = 260, y3 = 60;

export default function SalesTrackerMap() {
  const [progress, setProgress] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const containerRef = useRef(null);

  // Animation Loop
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setIsCompleted(false);
          return 0;
        }
        const next = prev + 1.5;
        if (next >= 80) {
          setIsCompleted(true);
        }
        return next;
      });
    }, 150);

    return () => clearInterval(interval);
  }, []);

  // Compute position (x, y) along the cubic Bezier curve during transit phase
  const transitEndProgress = 80;
  let px = x0;
  let py = y0;

  if (progress < transitEndProgress) {
    const t = progress / transitEndProgress;
    const mt = 1 - t;
    px = mt*mt*mt * x0 + 3*mt*mt*t * x1 + 3*mt*t*t * x2 + t*t*t * x3;
    py = mt*mt*mt * y0 + 3*mt*mt*t * y1 + 3*mt*t*t * y2 + t*t*t * y3;
  } else {
    px = x3;
    py = y3;
  }

  // Dynamic values
  const currentSpeed = isCompleted ? 0 : Math.round(22 + Math.sin(progress / 5) * 3);
  const accruedEarnings = isCompleted ? 45.00 : Math.min(45.00, parseFloat(((progress / transitEndProgress) * 45.00).toFixed(2)));
  const batteryPercent = Math.max(76, Math.round(92 - (progress / 100) * 8));

  return (
    <section id="live-tracker" className="relative py-24 border-t border-dark-border/40 overflow-visible bg-dark-bg">
      {/* Glow Blobs */}
      <div className="glow-blob top-1/3 left-[-10%] bg-accent-blue opacity-[0.05]" />
      <div className="glow-blob bottom-1/3 right-[-10%] bg-accent-indigo opacity-[0.05]" />

      <style dangerouslySetInnerHTML={{__html: `
        .map-perspective {
          perspective: 1200px;
        }
        .map-board {
          transform: rotateX(46deg) rotateY(0deg) rotateZ(-22deg);
          transform-style: preserve-3d;
          box-shadow: -15px 15px 40px rgba(0, 0, 0, 0.6), 0 0 30px rgba(99, 102, 241, 0.05);
          transition: transform 0.5s ease;
        }
        .map-board:hover {
          transform: rotateX(42deg) rotateY(0deg) rotateZ(-16deg) translateZ(8px);
        }
      `}} />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="text-xs font-semibold text-accent-violet tracking-wider uppercase mb-3">
            Real-Time Logistics
          </div>
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
            3D Sales & Dispatch Tracker
          </h2>
          <p className="text-gray-400">
            Secure, biometric dispatch tracking. Watch as field representatives record locations, sync coordinates, and accumulate trip payouts live.
          </p>
        </div>

        {/* Dashboard Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Manager View Card */}
          <div className="lg:col-span-5 flex flex-col gap-6 w-full text-left">
            <div className="glass-panel rounded-3xl p-7 border-white/[0.05] shadow-2xl relative overflow-hidden">
              {/* Profile Bar */}
              <div className="flex items-center justify-between border-b border-white/5 pb-5 mb-5">
                <div className="flex items-center gap-3.5">
                  <div className="relative">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-accent-purple to-accent-indigo text-white flex items-center justify-center font-display font-bold text-sm">
                      JD
                    </div>
                    <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 border-2 border-dark-bg animate-pulse" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-base text-white">John Doe</h3>
                    <p className="text-[10px] text-gray-500">Field Sales Rep • Active Shift</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[9px] text-gray-500 uppercase tracking-wider block">Battery</span>
                  <span className="text-xs font-bold text-white font-mono">{batteryPercent}%</span>
                </div>
              </div>

              {/* Live Telemetry Data */}
              <div className="grid grid-cols-2 gap-y-4 gap-x-6 mb-6">
                <div>
                  <span className="text-[9px] text-gray-500 uppercase tracking-wider block">Current Speed</span>
                  <span className="text-base font-bold text-white font-mono flex items-center gap-1 mt-0.5">
                    {currentSpeed} <span className="text-[10px] text-gray-500">km/h</span>
                  </span>
                </div>
                <div>
                  <span className="text-[9px] text-gray-500 uppercase tracking-wider block">Accrued Payout</span>
                  <span className="text-base font-bold text-accent-violet font-mono flex items-center gap-1 mt-0.5">
                    +${accruedEarnings.toFixed(2)}
                  </span>
                </div>
                <div>
                  <span className="text-[9px] text-gray-500 uppercase tracking-wider block">Security Level</span>
                  <span className="text-[10px] font-bold text-emerald-400 flex items-center gap-1 mt-1 font-sans">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    Bio & GPS Locked
                  </span>
                </div>
                <div>
                  <span className="text-[9px] text-gray-500 uppercase tracking-wider block">Active Status</span>
                  <span className={`text-[10px] font-bold mt-1 inline-block px-2 py-0.5 rounded-full ${
                    isCompleted 
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                      : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                  }`}>
                    {isCompleted ? 'Completed' : 'In Transit'}
                  </span>
                </div>
              </div>

              {/* Live Event Activity Feed */}
              <div className="flex flex-col gap-2.5">
                <div className="text-[9px] text-gray-500 font-semibold uppercase tracking-wider pl-0.5">
                  Telemetry Activity Logs
                </div>
                <div className="flex flex-col gap-2 rounded-xl bg-black/40 border border-white/5 p-4.5 min-h-[110px] justify-between">
                  <div className="flex items-start gap-2.5 text-[10.5px]">
                    <Clock className="w-4 h-4 text-accent-indigo shrink-0 mt-0.5" />
                    <div>
                      <span className="text-gray-500 font-mono mr-1.5">09:12</span>
                      <span className="text-gray-300">Shift verified via Touch ID Biometrics.</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 text-[10.5px]">
                    <Compass className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-gray-500 font-mono mr-1.5">09:14</span>
                      <span className="text-gray-300">GPS geo-boundary lock initialized.</span>
                    </div>
                  </div>
                  {isCompleted ? (
                    <div className="flex items-start gap-2.5 text-[10.5px] border-t border-emerald-500/10 pt-2 animate-fade-in text-emerald-400 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-mono mr-1.5">09:21</span>
                        <span>Client B reached. Trip payout logged to ledger.</span>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-start gap-2.5 text-[10.5px] border-t border-white/5 pt-2 text-gray-400 font-light">
                      <div className="w-2.5 h-2.5 rounded-full bg-blue-400 animate-ping shrink-0 mt-1 mr-1" />
                      <div>
                        <span>Dispatch route active...</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: 3D Holographic Map Deck */}
          <div className="lg:col-span-7 w-full flex justify-center py-4 z-10">
            <div className="map-perspective w-full max-w-[480px]">
              {/* Isometric Board Table */}
              <div className="map-board relative w-full aspect-[4/3] rounded-[36px] bg-gradient-to-br from-[#0c0a2b] via-[#05031b] to-black border border-white/[0.08] p-5 overflow-hidden">
                {/* Holographic Radar Radial Ring Lines */}
                <div className="absolute inset-[-10%] bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.06)_0%,transparent_70%)] pointer-events-none" />
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

                {/* SVG Render Deck */}
                <svg className="absolute inset-0 w-full h-full p-6" viewBox="0 0 300 200">
                  <defs>
                    <linearGradient id="map-glow-grad" x1="0" y1="1" x2="1" y2="0">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="50%" stopColor="#818cf8" />
                      <stop offset="100%" stopColor="#10b981" />
                    </linearGradient>
                  </defs>
                  
                  {/* Glowing Blur Trail */}
                  <path 
                    d={`M ${x0},${y0} C ${x1},${y1} ${x2},${y2} ${x3},${y3}`} 
                    fill="none" 
                    stroke="rgba(99, 102, 241, 0.25)" 
                    strokeWidth="8" 
                    className="blur-[5px]" 
                  />
                  {/* Sharp Line Trail */}
                  <path 
                    d={`M ${x0},${y0} C ${x1},${y1} ${x2},${y2} ${x3},${y3}`} 
                    fill="none" 
                    stroke="url(#map-glow-grad)" 
                    strokeWidth="2.5" 
                  />

                  {/* Hub / Start Node */}
                  <circle cx={x0} cy={y0} r="10" fill="rgba(99, 102, 241, 0.15)" />
                  <circle cx={x0} cy={y0} r="4.5" fill="#6366f1" />
                  <text x={x0 - 15} y={y0 + 15} fill="#64748b" fontSize="8" fontWeight="bold">Store Hub</text>

                  {/* Customer / End Node */}
                  <circle cx={x3} cy={y3} r="14" fill={isCompleted ? "rgba(16, 185, 129, 0.15)" : "rgba(59, 130, 246, 0.1)"} className={isCompleted ? "none" : "animate-ping"} />
                  <circle cx={x3} cy={y3} r="5" fill={isCompleted ? "#10b981" : "#3b82f6"} />
                  <text x={x3 + 12} y={y3 + 12} fill="#64748b" fontSize="8" fontWeight="bold">Client B</text>
                </svg>

                {/* Moving Agent Location Beacon */}
                <div 
                  className="absolute z-30 transition-all duration-150 ease-linear"
                  style={{ 
                    left: `${px}px`, 
                    top: `${py}px`,
                    transform: 'translate(-50%, -50%)',
                    transformStyle: 'preserve-3d'
                  }}
                >
                  {/* Glowing Pulse circles */}
                  <div className={`absolute inset-[-14px] rounded-full opacity-65 animate-ping border ${
                    isCompleted ? 'border-emerald-400 bg-emerald-500/5' : 'border-blue-400 bg-blue-500/5'
                  }`} />
                  
                  {/* Avatar Bubble Container */}
                  <div className={`relative w-8 h-8 rounded-full flex items-center justify-center border shadow-lg ${
                    isCompleted 
                      ? 'bg-emerald-500 border-emerald-400 text-white shadow-emerald-500/20' 
                      : 'bg-gradient-to-tr from-accent-purple to-accent-indigo border-accent-purple text-white shadow-accent-purple/20'
                  }`}>
                    <User className="w-4 h-4" />
                  </div>
                </div>

                {/* Floating Success Stamp card (Arrive Triggered) */}
                <div 
                  className={`absolute top-4 right-4 p-3 rounded-xl bg-dark-bg/95 border border-emerald-500/35 shadow-2xl transition-all duration-500 z-40 text-left flex items-start gap-2 max-w-[170px] pointer-events-none ${
                    isCompleted ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-90 -translate-y-2'
                  }`}
                  style={{
                    boxShadow: '0 8px 30px rgba(0,0,0,0.6)'
                  }}
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="text-[10px] font-bold text-white uppercase tracking-wider">Trip Complete</h5>
                    <p className="text-[8px] text-gray-400 mt-0.5">Route verified via Facial Biometrics & GPS lock.</p>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

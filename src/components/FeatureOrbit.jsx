import { useState } from 'react';
import { 
  MapPin, 
  Fingerprint, 
  Calendar, 
  Coins, 
  TrendingUp, 
  Compass, 
  Smartphone, 
  Layers 
} from 'lucide-react';

const features = [
  {
    name: "GPS Attendance",
    icon: MapPin,
    color: "from-orange-500/20 to-red-500/30 text-red-400 border-red-500/30",
    hoverColor: "hover:border-red-500 hover:shadow-red-500/30",
    textColor: "text-red-400",
    glowColor: "rgba(239, 68, 68, 0.4)"
  },
  {
    name: "Face Verification",
    icon: Fingerprint,
    color: "from-cyan-500/20 to-blue-500/30 text-cyan-400 border-cyan-500/30",
    hoverColor: "hover:border-cyan-400 hover:shadow-cyan-400/30",
    textColor: "text-cyan-400",
    glowColor: "rgba(34, 211, 238, 0.4)"
  },
  {
    name: "Leave Management",
    icon: Calendar,
    color: "from-amber-500/20 to-yellow-500/30 text-amber-400 border-amber-500/30",
    hoverColor: "hover:border-amber-400 hover:shadow-amber-400/30",
    textColor: "text-amber-400",
    glowColor: "rgba(251, 191, 36, 0.4)"
  },
  {
    name: "Payroll Compliance",
    icon: Coins,
    color: "from-emerald-500/20 to-green-500/30 text-emerald-400 border-emerald-500/30",
    hoverColor: "hover:border-emerald-400 hover:shadow-emerald-400/30",
    textColor: "text-emerald-400",
    glowColor: "rgba(52, 211, 153, 0.4)"
  },
  {
    name: "Sales Tracking",
    icon: TrendingUp,
    color: "from-rose-500/20 to-pink-500/30 text-rose-400 border-rose-500/30",
    hoverColor: "hover:border-rose-400 hover:shadow-rose-400/30",
    textColor: "text-rose-400",
    glowColor: "rgba(251, 113, 133, 0.4)"
  },
  {
    name: "Route Mapping",
    icon: Compass,
    color: "from-blue-500/20 to-indigo-500/30 text-blue-400 border-blue-500/30",
    hoverColor: "hover:border-blue-400 hover:shadow-blue-400/30",
    textColor: "text-blue-400",
    glowColor: "rgba(96, 165, 250, 0.4)"
  },
  {
    name: "Mobile App Hub",
    icon: Smartphone,
    color: "from-purple-500/20 to-violet-500/30 text-purple-400 border-purple-500/30",
    hoverColor: "hover:border-purple-400 hover:shadow-purple-400/30",
    textColor: "text-purple-400",
    glowColor: "rgba(192, 132, 252, 0.4)"
  }
];

export default function FeatureOrbit() {
  const [isPaused, setIsPaused] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  // Orbit radius (in pixels)
  const R = 125;

  return (
    <div className="relative w-full h-[320px] flex items-center justify-center select-none">
      {/* Styles for isolated animations */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes orbit-spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes orbit-spin-reverse {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(-360deg); }
        }
        @keyframes bubble-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes core-pulse {
          0%, 100% { transform: scale(1); filter: drop-shadow(0 0 15px rgba(124, 58, 237, 0.35)); }
          50% { transform: scale(1.04); filter: drop-shadow(0 0 25px rgba(124, 58, 237, 0.6)); }
        }
      `}} />

      {/* Orbit Rings Background */}
      <div className="absolute w-[250px] h-[250px] rounded-full border border-dashed border-white/10 pointer-events-none z-0" />
      <div className="absolute w-[160px] h-[160px] rounded-full border border-dotted border-white/5 pointer-events-none z-0" />

      {/* Central Hub Core */}
      <div className="absolute z-20 flex items-center justify-center pointer-events-auto">
        <div className="relative w-20 h-20 rounded-full flex items-center justify-center bg-dark-bg border border-accent-purple/35 shadow-inner">
          {/* Pulsing inner core */}
          <div 
            className="w-14 h-14 rounded-full bg-gradient-to-tr from-accent-purple via-accent-indigo to-accent-blue flex items-center justify-center text-white shadow-lg"
            style={{ animation: 'core-pulse 4s ease-in-out infinite' }}
          >
            <Layers className="w-6 h-6 animate-pulse" />
          </div>
          {/* Orbit dash indicator ring */}
          <div className="absolute inset-[-10px] border border-dashed border-accent-purple/20 rounded-full animate-[spin_30s_linear_infinite]" />
        </div>
      </div>

      {/* Orbiting Container */}
      <div 
        className="absolute w-[250px] h-[250px] flex items-center justify-center z-10 transition-all duration-300"
        style={{ 
          animation: 'orbit-spin 42s linear infinite',
          animationPlayState: isPaused ? 'paused' : 'running'
        }}
      >
        {features.map((feature, idx) => {
          const Icon = feature.icon;
          
          // Calculate positioning on the circular perimeter
          const angle = (idx * 2 * Math.PI) / features.length;
          const x = Math.sin(angle) * R;
          const y = -Math.cos(angle) * R;

          return (
            <div 
              key={idx}
              className="absolute top-1/2 left-1/2 group"
              style={{ 
                transform: `translate(-50%, -50%) translate(${x}px, ${y}px)` 
              }}
              onMouseEnter={() => {
                setIsPaused(true);
                setHoveredIndex(idx);
              }}
              onMouseLeave={() => {
                setIsPaused(false);
                setHoveredIndex(null);
              }}
            >
              {/* Counter-rotating element to keep icon upright */}
              <div 
                className="flex flex-col items-center relative transition-transform duration-300"
                style={{ 
                  animation: `orbit-spin-reverse 42s linear infinite, bubble-float 6s ease-in-out infinite`,
                  animationDelay: `0s, ${idx * -0.85}s`,
                  animationPlayState: isPaused ? 'paused, paused' : 'running, running'
                }}
              >
                {/* Bubble button */}
                <div 
                  className={`w-12 h-12 rounded-full bg-gradient-to-tr ${feature.color} border backdrop-blur-md flex items-center justify-center cursor-pointer transition-all duration-300 transform group-hover:scale-120 group-hover:bg-white/10 ${feature.hoverColor}`}
                  style={{
                    boxShadow: hoveredIndex === idx ? `0 0 18px ${feature.glowColor}` : 'none'
                  }}
                >
                  <Icon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
                </div>

                {/* Floating tooltip label tag */}
                <div 
                  className={`absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-md bg-dark-bg/95 border border-white/10 text-[10px] font-medium tracking-wide ${feature.textColor} shadow-2xl pointer-events-none transition-all duration-300 transform z-30 ${
                    hoveredIndex === idx 
                      ? 'opacity-100 scale-100 translate-y-0' 
                      : 'opacity-0 scale-90 -translate-y-1'
                  }`}
                  style={{
                    boxShadow: hoveredIndex === idx ? `0 4px 15px rgba(0,0,0,0.5)` : 'none'
                  }}
                >
                  {feature.name}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { Menu, X, Layers, ChevronRight } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
      scrolled 
        ? 'py-4 bg-dark-bg/75 backdrop-blur-md border-b border-dark-border shadow-lg' 
        : 'py-6 bg-transparent border-b border-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-accent-purple to-accent-indigo text-white shadow-lg shadow-accent-purple/20 group-hover:scale-105 transition-transform duration-300">
            <Layers className="w-5.5 h-5.5" />
            <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-accent-purple to-accent-indigo blur-sm opacity-50 group-hover:opacity-75 transition-opacity duration-300 z-[-1]" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-white group-hover:text-glow transition-all duration-300">
            Nova<span className="text-accent-violet">HR</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {['Features', 'Solutions', 'Analytics', 'Pricing'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors duration-200 relative group py-2"
            >
              {item}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-accent-purple to-accent-indigo transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a href="#login" className="text-sm font-medium text-gray-300 hover:text-white transition-colors duration-200">
            Sign In
          </a>
          <button className="btn-primary flex items-center gap-1.5 text-sm !px-5 !py-2.5">
            Book Demo
            <ChevronRight className="w-4 h-4 transition-transform duration-300 hover:translate-x-0.5" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-gray-400 hover:text-white focus:outline-none transition-colors duration-200"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div className={`md:hidden fixed inset-0 top-[72px] z-40 bg-dark-bg/95 backdrop-blur-xl border-t border-dark-border transition-all duration-300 ease-in-out ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}>
        <div className="flex flex-col p-6 gap-6 h-full">
          {['Features', 'Solutions', 'Analytics', 'Pricing'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-gray-300 hover:text-white transition-colors py-2 border-b border-dark-border"
            >
              {item}
            </a>
          ))}
          <div className="flex flex-col gap-4 mt-auto mb-10">
            <a 
              href="#login" 
              onClick={() => setIsOpen(false)}
              className="text-center py-3 text-gray-300 hover:text-white font-medium transition-colors"
            >
              Sign In
            </a>
            <button 
              onClick={() => setIsOpen(false)}
              className="btn-primary w-full text-center py-3.5 flex justify-center items-center gap-1"
            >
              Book Demo
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

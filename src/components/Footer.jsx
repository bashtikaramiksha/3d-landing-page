import { Layers, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-dark-border/40 bg-dark-bg/20 backdrop-blur-sm py-16 relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12 text-left">
          
          {/* Brand Column */}
          <div className="col-span-2 flex flex-col items-start pr-0 md:pr-8">
            <a href="#" className="flex items-center gap-2 mb-4 group">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-accent-purple to-accent-indigo text-white shadow-lg">
                <Layers className="w-4 h-4" />
              </div>
              <span className="font-display font-bold text-lg text-white">
                Nova<span className="text-accent-violet">HR</span>
              </span>
            </a>
            <p className="text-xs text-gray-500 leading-relaxed max-w-xs mb-6">
              Empowering global teams with futuristic artificial intelligence workspaces for hiring, payroll compliance, and active organizational analytics.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" aria-label="Twitter" className="p-2 rounded-lg bg-white/5 border border-dark-border text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-200">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a href="#" aria-label="LinkedIn" className="p-2 rounded-lg bg-white/5 border border-dark-border text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-200">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z" />
                </svg>
              </a>
              <a href="#" aria-label="GitHub" className="p-2 rounded-lg bg-white/5 border border-dark-border text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-200">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.11.82-.26.82-.577v-2.234c-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22v3.293c0 .319.22.694.825.576C20.565 21.795 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Links Column 1 */}
          <div>
            <h4 className="font-display text-sm font-semibold text-white mb-4">Product</h4>
            <ul className="flex flex-col gap-2.5 text-xs text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors duration-150">Features</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-150">Integrations</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-150">Enterprise</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-150">Pricing</a></li>
            </ul>
          </div>

          {/* Links Column 2 */}
          <div>
            <h4 className="font-display text-sm font-semibold text-white mb-4">Resources</h4>
            <ul className="flex flex-col gap-2.5 text-xs text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors duration-150">Documentation</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-150">API Reference</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-150">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-150">Security</a></li>
            </ul>
          </div>

          {/* Links Column 3 */}
          <div>
            <h4 className="font-display text-sm font-semibold text-white mb-4">Company</h4>
            <ul className="flex flex-col gap-2.5 text-xs text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors duration-150">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-150">Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-150">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-150">Press Kit</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Line */}
        <div className="border-t border-dark-border/40 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div>
            &copy; {new Date().getFullYear()} NovaHR Technologies Inc. All rights reserved.
          </div>
          <div className="flex items-center gap-1.5">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-current animate-pulse" />
            <span>for the future workforce.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

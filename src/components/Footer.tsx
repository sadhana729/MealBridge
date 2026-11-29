import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  ExternalLink, 
  Sparkles, 
  BookOpen, 
  HelpCircle,
  RotateCcw
} from 'lucide-react';
import { MealBridgeLogo } from './MealBridgeLogo';
import { resetDemoData } from '../utils/storage';
import { useToast } from './Toast';

export const Footer: React.FC = () => {
  const { showToast } = useToast();

  const handleResetData = () => {
    if (window.confirm('Reset all locally stored demo entries, simulator records, and partner requests back to clean state?')) {
      resetDemoData();
      showToast('Local prototype storage cleared successfully.', 'info');
      setTimeout(() => {
        window.location.reload();
      }, 500);
    }
  };

  return (
    <footer className="bg-forest text-cream border-t border-forest-light/30 pt-16 pb-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-cream/15">
          {/* Brand & Purpose */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-block">
              <MealBridgeLogo size={46} showWordmark={true} showTagline={true} variant="footer" />
            </Link>
            <p className="text-sand/80 text-sm leading-relaxed max-w-sm">
              A community food-redistribution platform concept exploring how surplus food can be responsibly identified, tracked, and directed toward verified social initiatives rather than waste.
            </p>
            <div className="pt-2">
              <span className="inline-block px-3 py-1 bg-cream/10 border border-cream/15 rounded-lg text-xs font-mono text-sage">
                Theme: Food That Finds Its Way
              </span>
            </div>
          </div>

          {/* Platform Exploration */}
          <div>
            <h4 className="text-white font-display font-bold text-sm uppercase tracking-wider mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-sand/80">
              <li>
                <Link to="/food-board" className="hover:text-white transition-colors">
                  Food Rescue Board
                </Link>
              </li>
              <li>
                <Link to="/share" className="hover:text-white transition-colors">
                  Share Surplus
                </Link>
              </li>
              <li>
                <Link to="/partners" className="hover:text-white transition-colors">
                  Community Partners
                </Link>
              </li>
              <li>
                <Link to="/tracker" className="hover:text-white transition-colors">
                  Bridge Tracker
                </Link>
              </li>
              <li>
                <Link to="/impact" className="hover:text-white transition-colors">
                  Impact Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Knowledge & Safety */}
          <div>
            <h4 className="text-white font-display font-bold text-sm uppercase tracking-wider mb-4">
              Safety & Simulation
            </h4>
            <ul className="space-y-2.5 text-sm text-sand/80">
              <li>
                <Link to="/food-safety" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-sage" />
                  <span>Food Safety Centre</span>
                </Link>
              </li>
              <li>
                <Link to="/simulator" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-terracotta" />
                  <span>Decision Simulator</span>
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About MealBridge
                </Link>
              </li>
              <li>
                <button
                  onClick={handleResetData}
                  className="text-left text-xs text-sand/60 hover:text-white transition-colors flex items-center gap-1.5 mt-2"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Demo Storage</span>
                </button>
              </li>
            </ul>
          </div>

          {/* External Guidance Reference */}
          <div>
            <h4 className="text-white font-display font-bold text-sm uppercase tracking-wider mb-4">
              Authoritative Guidance
            </h4>
            <ul className="space-y-2.5 text-xs text-sand/70">
              <li>
                <a 
                  href="https://fssai.gov.in" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-white flex items-center gap-1"
                >
                  <span>FSSAI Surplus Food Recovery</span>
                  <ExternalLink className="w-3 h-3 text-sage" />
                </a>
              </li>
              <li>
                <a 
                  href="https://www.who.int/initiatives/five-keys-to-safer-food" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-white flex items-center gap-1"
                >
                  <span>WHO 5 Keys to Safer Food</span>
                  <ExternalLink className="w-3 h-3 text-sage" />
                </a>
              </li>
              <li>
                <a 
                  href="https://www.unep.org/resources/report/unep-food-waste-index-report-2024" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-white flex items-center gap-1"
                >
                  <span>UNEP Food Waste Index</span>
                  <ExternalLink className="w-3 h-3 text-sage" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Prototype Boundary Disclaimer */}
        <div className="pt-8 pb-4 text-xs text-sand/60 leading-relaxed border-b border-cream/10 space-y-2">
          <p className="font-semibold text-sand/90">
            PROTOTYPE NOTICE & REALITY BOUNDARY:
          </p>
          <p>
            MealBridge is a frontend-only demonstration platform. All listings, partner organizations, tracking stages, portion numbers, and simulations are illustrative and stored in client-side localStorage. MealBridge does NOT arrange real food pickups, connect real donors, verify registered charities, certify food safety, or collect monetary donations.
          </p>
        </div>

        {/* Bottom Credits */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-sand/60 gap-4">
          <p>© 2026 MealBridge Project</p>
          <div className="flex items-center gap-4">
            <Link to="/about" className="hover:text-cream">Project Limitations</Link>
            <span>•</span>
            <Link to="/food-safety" className="hover:text-cream">Safety Checklist</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

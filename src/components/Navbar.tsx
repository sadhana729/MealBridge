import React, { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { 
  Menu, 
  X, 
  Share2, 
} from 'lucide-react';
import { MealBridgeLogo } from './MealBridgeLogo';
import { ThemeSwitcher } from './ThemeSwitcher';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/food-board', label: 'Food Board' },
    { to: '/share', label: 'Share Surplus' },
    { to: '/partners', label: 'Partners' },
    { to: '/tracker', label: 'Bridge Tracker' },
    { to: '/food-safety', label: 'Food Safety' },
    { to: '/impact', label: 'Impact' },
    { to: '/simulator', label: 'Simulator' },
    { to: '/about', label: 'About' },
  ];

  return (
    <>
      {/* Top Prototype & Context Banner */}
      {/* <div className="bg-forest-dark text-cream/95 text-xs py-1.5 px-4 text-center border-b border-forest/30 flex items-center justify-center gap-2">
        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-accent text-charcoal uppercase tracking-wider">
          Concept Demonstration
        </span>
        <span className="hidden sm:inline font-medium">SSN YRC Mega Online Activity Event 2026</span>
        <span className="hidden md:inline text-cream/80">• Simulated data only. No real pickups or food certifications.</span>
      </div> */}

      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-sand/50 transition-all shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
          {/* Redesigned Logo / Brand */}
          <Link 
            to="/" 
            className="flex items-center group focus:outline-hidden focus:ring-2 focus:ring-primary rounded-xl p-1"
            aria-label="MealBridge Home"
          >
            <MealBridgeLogo size={42} showWordmark={true} showTagline={true} />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `px-2.5 py-2 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'text-primary font-bold bg-secondary-subtle'
                      : 'text-charcoal/75 hover:text-primary hover:bg-sand/30'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Action CTA, Theme Switcher & Mobile trigger */}
          <div className="flex items-center gap-2.5">
            {/* Theme Switcher Button */}
            <ThemeSwitcher />

            <Link
              to="/share"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-primary hover:bg-primary-light shadow-xs transition-all active:scale-98"
            >
              <Share2 className="w-4 h-4 text-accent" />
              <span>Share Surplus</span>
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              className="xl:hidden p-2 rounded-xl text-charcoal hover:bg-sand/40 focus:outline-hidden focus:ring-2 focus:ring-primary"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden border-b border-sand/60 bg-white/98 backdrop-blur-md px-4 pt-3 pb-6 space-y-2 animate-fade-in shadow-xl">
            <div className="grid grid-cols-1 gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-xl text-base font-medium transition-colors ${
                      isActive
                        ? 'text-primary font-bold bg-secondary-subtle border-l-4 border-primary'
                        : 'text-charcoal/80 hover:bg-sand/20'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>

            <div className="pt-4 border-t border-sand/40 flex flex-col gap-2">
              <Link
                to="/share"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold text-white bg-primary hover:bg-primary-light"
              >
                <Share2 className="w-5 h-5 text-accent" />
                <span>Record Surplus Food</span>
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

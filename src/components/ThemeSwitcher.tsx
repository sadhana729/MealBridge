import React, { useState, useRef, useEffect } from 'react';
import { Palette, Check, Sparkles } from 'lucide-react';
import { useTheme, THEMES, ThemeId } from '../context/ThemeContext';

interface ThemeSwitcherProps {
  className?: string;
  compact?: boolean;
}

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({
  className = '',
  compact = false,
}) => {
  const { theme, setTheme, themeConfig } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const themeList = Object.values(THEMES);

  return (
    <div className={`relative inline-block text-left ${className}`} ref={dropdownRef}>
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label={`Change theme. Current theme: ${themeConfig.name}`}
        className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-sand/70 bg-white/90 hover:bg-white text-ink text-xs font-semibold shadow-2xs hover:border-primary/50 transition-all focus:outline-hidden focus:ring-2 focus:ring-primary"
      >
        {/* Active Theme Mini Swatch Dots */}
        <div className="flex items-center -space-x-1">
          <span
            className="w-3 h-3 rounded-full border border-white shadow-xs"
            style={{ backgroundColor: themeConfig.palette.primary }}
          />
          <span
            className="w-3 h-3 rounded-full border border-white shadow-xs"
            style={{ backgroundColor: themeConfig.palette.accent }}
          />
        </div>

        {!compact && (
          <span className="hidden sm:inline font-medium">
            {themeConfig.name}
          </span>
        )}

        <Palette className="w-3.5 h-3.5 text-primary opacity-80" />
      </button>

      {/* Popover / Dropdown Menu */}
      {isOpen && (
        <div
          role="listbox"
          aria-label="Color Themes"
          className="absolute right-0 mt-2 w-64 rounded-2xl bg-white shadow-xl border border-sand/80 p-2 z-50 animate-fade-in text-ink"
        >
          <div className="px-3 py-2 border-b border-sand/40 mb-1 flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-ink-muted flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-primary" />
              <span>Select Visual Identity</span>
            </span>
          </div>

          <div className="space-y-1">
            {themeList.map((t) => {
              const isActive = t.id === theme;
              return (
                <button
                  key={t.id}
                  role="option"
                  aria-selected={isActive}
                  onClick={() => {
                    setTheme(t.id);
                    setIsOpen(false);
                  }}
                  className={`w-full text-left p-2.5 rounded-xl transition-all flex items-start justify-between group ${
                    isActive
                      ? 'bg-primary-subtle border border-primary/20 text-primary font-bold'
                      : 'hover:bg-sand/30 text-ink/80'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      {/* Swatch Previews */}
                      <div className="flex items-center gap-1">
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/10"
                          style={{ backgroundColor: t.palette.primary }}
                          title={`Primary: ${t.palette.primary}`}
                        />
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/10"
                          style={{ backgroundColor: t.palette.accent }}
                          title={`Accent: ${t.palette.accent}`}
                        />
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/10"
                          style={{ backgroundColor: t.palette.secondary }}
                          title={`Secondary: ${t.palette.secondary}`}
                        />
                      </div>
                      <span className="text-xs font-semibold">{t.name}</span>
                    </div>
                    <p className="text-[10px] text-ink-muted pl-0.5">
                      {t.tagline}
                    </p>
                  </div>

                  {isActive && (
                    <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

import React from 'react';

interface MealBridgeLogoProps {
  className?: string;
  size?: number | string;
  showWordmark?: boolean;
  showTagline?: boolean;
  variant?: 'navbar' | 'footer' | 'standalone';
}

/**
 * MealBridge Custom SVG Logo Mark:
 * Depicts an overarching dynamic redistribution bridge spanning between two community pillars,
 * cradling a warm nourishment bowl with rising fresh food/sharing leaves at its center.
 * Fully theme-aware using CSS custom variables var(--color-primary), var(--color-accent), and var(--color-secondary).
 */
export const MealBridgeLogo: React.FC<MealBridgeLogoProps> = ({
  className = '',
  size = 40,
  showWordmark = false,
  showTagline = false,
  variant = 'navbar',
}) => {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* SVG Icon Mark */}
      <div 
        className="relative flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-105"
        style={{ width: size, height: size }}
      >
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-xs"
          aria-hidden="true"
        >
          {/* Background Rounded Shield / Tile */}
          <rect
            width="48"
            height="48"
            rx="14"
            fill="var(--color-primary)"
            className="transition-colors duration-300"
          />

          {/* Golden / Accent Connecting Arch (The "Bridge") */}
          <path
            d="M8 32C13 18 35 18 40 32"
            stroke="var(--color-accent)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Under-bridge Support Roadway Deck */}
          <path
            d="M14 30.5H34"
            stroke="var(--color-accent)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="2 2"
            opacity="0.85"
          />

          {/* Nourishment Bowl base resting gracefully upon the bridge */}
          <path
            d="M17 26C17 31.5228 20.134 35 24 35C27.866 35 31 31.5228 31 26H17Z"
            fill="var(--color-background)"
          />

          {/* Left Vitality Leaf / Harvest Sprout */}
          <path
            d="M24 23C21 19 18 20 18 23C19 25 22 25 24 23Z"
            fill="var(--color-secondary)"
          />

          {/* Right Vitality Leaf / Food Flow Steam */}
          <path
            d="M24 23C27 17 31 18 30 21C29 24 26 25 24 23Z"
            fill="var(--color-accent)"
          />

          {/* Central Connecting Spark / Star of Care */}
          <circle cx="24" cy="15.5" r="2.2" fill="var(--color-background)" />
        </svg>
      </div>

      {/* Optional Wordmark */}
      {showWordmark && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5 leading-none">
            <span 
              className={`font-display font-black tracking-tight ${
                variant === 'footer' ? 'text-2xl text-cream' : 'text-xl'
              }`}
              style={{ color: variant === 'footer' ? 'var(--color-background)' : 'var(--color-primary)' }}
            >
              MealBridge
            </span>
            <span 
              className="w-2 h-2 rounded-full inline-block"
              style={{ backgroundColor: 'var(--color-accent)' }}
            />
          </div>
          {showTagline && (
            <p 
              className="text-[10px] font-medium uppercase tracking-widest mt-1 opacity-80"
              style={{ color: variant === 'footer' ? 'var(--color-secondary)' : 'var(--color-text)' }}
            >
              Food That Finds Its Way
            </p>
          )}
        </div>
      )}
    </div>
  );
};

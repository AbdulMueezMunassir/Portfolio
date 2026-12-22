import React from 'react';
import type { ThemeMode } from '../App';

interface AnimatedBackgroundProps {
  theme: ThemeMode;
}

/**
 * Lightweight CSS-only ambient background.
 * Zero requestAnimationFrame loops or pointer listeners for smooth 60fps scrolling.
 */
export const AnimatedBackground: React.FC<AnimatedBackgroundProps> = ({ theme }) => {
  const isLight = theme === 'clean-light';

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-20 overflow-hidden pointer-events-none select-none"
    >
      {/* Subtle top-center radial accent */}
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full blur-[120px] opacity-60 transition-colors duration-500"
        style={{
          background: isLight
            ? 'radial-gradient(circle, rgba(14, 165, 233, 0.14) 0%, rgba(99, 102, 241, 0.06) 50%, transparent 75%)'
            : 'radial-gradient(circle, rgba(6, 182, 212, 0.16) 0%, rgba(37, 99, 235, 0.08) 50%, transparent 75%)',
        }}
      />

      {/* Subtle micro-dot grid */}
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: isLight
            ? 'radial-gradient(rgba(15, 23, 42, 0.08) 1px, transparent 1px)'
            : 'radial-gradient(rgba(148, 163, 184, 0.08) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
    </div>
  );
};

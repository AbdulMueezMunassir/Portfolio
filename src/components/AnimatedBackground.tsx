import React from 'react';
import type { ThemeMode } from '../App';

interface AnimatedBackgroundProps {
  theme: ThemeMode;
}

/**
 * Lightweight GPU-composited Atomic orbital background.
 * Uses pure SVG + CSS transforms (zero JS animation loops) for smooth 60fps performance
 * and adapts cleanly to both Light and Dark themes.
 */
export const AnimatedBackground: React.FC<AnimatedBackgroundProps> = ({ theme }) => {
  const isLight = theme === 'clean-light';

  const orbitStroke = isLight ? 'rgba(14, 165, 233, 0.18)' : 'rgba(56, 189, 248, 0.16)';
  const orbitStrokeSecondary = isLight ? 'rgba(99, 102, 241, 0.14)' : 'rgba(34, 211, 238, 0.12)';
  const nodeColor = isLight ? '#0284c7' : '#38bdf8';
  const nodeSecondary = isLight ? '#4f46e5' : '#22d3ee';

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-20 overflow-hidden pointer-events-none select-none"
    >
      {/* Top ambient radial glow */}
      <div
        className="absolute -top-44 left-1/2 -translate-x-1/2 w-[920px] h-[520px] rounded-full blur-[120px] opacity-65 transition-colors duration-500"
        style={{
          background: isLight
            ? 'radial-gradient(circle, rgba(14, 165, 233, 0.16) 0%, rgba(99, 102, 241, 0.08) 50%, transparent 75%)'
            : 'radial-gradient(circle, rgba(6, 182, 212, 0.18) 0%, rgba(37, 99, 235, 0.09) 50%, transparent 75%)',
        }}
      />

      {/* Bottom-right subtle accent glow */}
      <div
        className="absolute -bottom-48 -right-32 w-[620px] h-[620px] rounded-full blur-[130px] opacity-45 transition-colors duration-500"
        style={{
          background: isLight
            ? 'radial-gradient(circle, rgba(99, 102, 241, 0.12) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(14, 165, 233, 0.14) 0%, transparent 70%)',
        }}
      />

      {/* Subtle micro-dot grid */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: isLight
            ? 'radial-gradient(rgba(15, 23, 42, 0.07) 1px, transparent 1px)'
            : 'radial-gradient(rgba(148, 163, 184, 0.08) 1px, transparent 1px)',
          backgroundSize: '30px 30px',
        }}
      />

      {/* Primary Atomic Orbital System (Top-Right) */}
      <div className="absolute -top-24 -right-24 sm:top-4 sm:right-6 w-[420px] h-[420px] sm:w-[540px] sm:h-[540px] opacity-75">
        <svg viewBox="0 0 400 400" className="w-full h-full overflow-visible">
          {/* Core nucleus glow */}
          <circle
            cx="200"
            cy="200"
            r="5"
            fill={nodeColor}
            opacity={isLight ? 0.45 : 0.65}
          />
          <circle
            cx="200"
            cy="200"
            r="16"
            fill="none"
            stroke={orbitStroke}
            strokeWidth="1"
            strokeDasharray="3 4"
          />

          {/* Orbit 1 */}
          <g className="origin-center animate-[spin_42s_linear_infinite]">
            <ellipse
              cx="200"
              cy="200"
              rx="165"
              ry="62"
              fill="none"
              stroke={orbitStroke}
              strokeWidth="1.2"
              transform="rotate(-24 200 200)"
            />
            <circle cx="350" cy="133" r="3.5" fill={nodeColor} opacity="0.8" />
          </g>

          {/* Orbit 2 */}
          <g className="origin-center animate-[spin_54s_linear_infinite_reverse]">
            <ellipse
              cx="200"
              cy="200"
              rx="165"
              ry="62"
              fill="none"
              stroke={orbitStrokeSecondary}
              strokeWidth="1.2"
              transform="rotate(36 200 200)"
            />
            <circle cx="72" cy="108" r="3" fill={nodeSecondary} opacity="0.75" />
          </g>

          {/* Orbit 3 */}
          <g className="origin-center animate-[spin_66s_linear_infinite]">
            <ellipse
              cx="200"
              cy="200"
              rx="165"
              ry="62"
              fill="none"
              stroke={orbitStroke}
              strokeWidth="1"
              strokeDasharray="5 5"
              transform="rotate(90 200 200)"
            />
            <circle cx="200" cy="35" r="2.8" fill={nodeColor} opacity="0.7" />
          </g>
        </svg>
      </div>

      {/* Secondary Subtle Atomic Ring (Bottom-Left) */}
      <div className="hidden md:block absolute -bottom-32 -left-28 w-[420px] h-[420px] opacity-55">
        <svg viewBox="0 0 400 400" className="w-full h-full overflow-visible">
          <g className="origin-center animate-[spin_70s_linear_infinite]">
            <ellipse
              cx="200"
              cy="200"
              rx="150"
              ry="56"
              fill="none"
              stroke={orbitStrokeSecondary}
              strokeWidth="1.1"
              transform="rotate(20 200 200)"
            />
            <circle cx="340" cy="251" r="3" fill={nodeSecondary} opacity="0.7" />
          </g>
          <g className="origin-center animate-[spin_58s_linear_infinite_reverse]">
            <ellipse
              cx="200"
              cy="200"
              rx="150"
              ry="56"
              fill="none"
              stroke={orbitStroke}
              strokeWidth="1"
              transform="rotate(-40 200 200)"
            />
            <circle cx="85" cy="296" r="2.5" fill={nodeColor} opacity="0.65" />
          </g>
        </svg>
      </div>
    </div>
  );
};

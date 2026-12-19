import React from 'react';
import { motion } from 'motion/react';

export function FourPointStar({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 1.2C13 8.2 15.8 11 22.8 12C15.8 13 13 15.8 12 22.8C11 15.8 8.2 13 1.2 12C8.2 11 11 8.2 12 1.2Z"
        fill="#FACC15"
      />
    </svg>
  );
}

export function PosterBackdrop({ theme = 'dark' }: { theme?: 'dark' | 'light' }) {
  const isLight = theme === 'light';

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden transition-colors duration-300"
      aria-hidden="true"
    >
      {/* Rich Burgundy-to-Teal (Dark) or Crisp Warm Ivory (Light) Backdrop */}
      <div
        className="absolute inset-0 transition-all duration-300"
        style={{
          background: isLight
            ? 'radial-gradient(95% 65% at 50% 12%, #FFFFFF 0%, #F7F4EF 58%, #EFECE4 100%)'
            : 'radial-gradient(95% 65% at 50% 18%, #4A0D23 0%, #260A19 44%, #0B191C 100%)',
        }}
      />

      {/* Ambient Magenta Glow Upper Center + Teal Glow Lower Right (Dark Mode Only; Keep Light Clean & Crisp) */}
      {!isLight && (
        <>
          <div
            className="absolute top-[8%] left-1/2 -translate-x-1/2 w-[520px] h-[340px] rounded-full blur-3xl opacity-40"
            style={{
              background: 'radial-gradient(circle, #9D174D 0%, transparent 72%)',
            }}
          />
          <div
            className="absolute bottom-[6%] right-[-8%] w-[380px] h-[340px] rounded-full blur-3xl opacity-35"
            style={{
              background: 'radial-gradient(circle, #0F766E 0%, transparent 72%)',
            }}
          />
        </>
      )}

      {/* Delicate Concentric Contour Wave Lines */}
      <svg
        viewBox="0 0 1000 1400"
        preserveAspectRatio="xMidYMid slice"
        className={`absolute inset-0 w-full h-full ${isLight ? 'opacity-28' : 'opacity-40'}`}
        fill="none"
      >
        <path
          d="M -60 120 C 160 220, 320 60, 520 190 C 740 330, 880 140, 1080 240"
          stroke={isLight ? '#BE185D' : '#EC4899'}
          strokeWidth="1.15"
          strokeOpacity={isLight ? '0.26' : '0.45'}
        />
        <path
          d="M -80 280 C 180 390, 360 190, 560 320 C 780 460, 890 270, 1080 380"
          stroke={isLight ? '#0F172A' : '#F43F5E'}
          strokeWidth="0.95"
          strokeOpacity={isLight ? '0.14' : '0.32'}
        />
        <circle
          cx="500"
          cy="620"
          r="340"
          stroke={isLight ? '#B45309' : '#FACC15'}
          strokeWidth="0.9"
          strokeOpacity={isLight ? '0.18' : '0.22'}
        />
        <circle
          cx="500"
          cy="620"
          r="460"
          stroke={isLight ? '#0F766E' : '#2DD4BF'}
          strokeWidth="0.9"
          strokeOpacity={isLight ? '0.2' : '0.22'}
        />
        <path
          d="M -80 1120 C 200 1020, 420 1210, 680 1060 C 860 955, 960 1060, 1080 990"
          stroke={isLight ? '#0F766E' : '#2DD4BF'}
          strokeWidth="1.15"
          strokeOpacity={isLight ? '0.24' : '0.35'}
        />
      </svg>

      {/* Subtle Floating Pride Accent Dots */}
      <motion.div
        animate={{ y: [-4, 4, -4], opacity: [0.55, 0.9, 0.55] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className={`absolute top-[25%] left-[33%] w-1.5 h-1.5 rounded-full ${
          isLight ? 'bg-[#BE185D]/45' : 'bg-[#FDBA74]'
        }`}
      />
      <motion.div
        animate={{ y: [4, -4, 4], opacity: [0.5, 0.85, 0.5] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
        className={`absolute top-[41%] right-[14%] w-2 h-2 rounded-full ${
          isLight ? 'bg-[#0F766E]/40' : 'bg-[#FACC15]'
        }`}
      />
      <motion.div
        animate={{ y: [-3, 5, -3], opacity: [0.5, 0.85, 0.5] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className={`absolute bottom-[32%] left-[12%] w-1.5 h-1.5 rounded-full ${
          isLight ? 'bg-[#0369A1]/45' : 'bg-[#38BDF8]'
        }`}
      />
    </div>
  );
}

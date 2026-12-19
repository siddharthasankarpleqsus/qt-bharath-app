import React from 'react';
import { CollectiveId, StoryThemeId } from '../data/storiesData';

/* -------------------------------------------------------------------------- */
/* 1. Five Circular Medallion Artworks for the 5 Story Themes                 */
/* -------------------------------------------------------------------------- */

export function ThemeCircleArt({ themeId }: { themeId: StoryThemeId }) {
  if (themeId === 'making-a-living') {
    // Glowing golden lantern, woven craft loom & blooming lotus petals inside crimson-indigo circle
    return (
      <svg viewBox="0 0 120 120" className="w-full h-full" fill="none" aria-hidden="true">
        <circle cx="60" cy="60" r="56" fill="#230B1D" />
        <circle cx="60" cy="60" r="46" fill="#FB923C" fillOpacity="0.16" />
        {/* Woven golden threads */}
        <path d="M18 76 C38 64, 82 88, 102 72" stroke="#FACC15" strokeWidth="2" strokeOpacity="0.65" />
        <path d="M22 86 C48 74, 72 96, 98 84" stroke="#2DD4BF" strokeWidth="1.8" strokeOpacity="0.65" />
        {/* Rising lotus / artisan flame */}
        <path d="M60 78 C42 74, 30 58, 34 42 C46 48, 54 62, 60 78 Z" fill="#F43F5E" stroke="#FAF5EA" strokeWidth="1.4" />
        <path d="M60 78 C78 74, 90 58, 86 42 C74 48, 66 62, 60 78 Z" fill="#0D9488" stroke="#FAF5EA" strokeWidth="1.4" />
        <path d="M60 78 C48 58, 50 32, 60 20 C70 32, 72 58, 60 78 Z" fill="#FACC15" stroke="#FFFBF4" strokeWidth="1.6" />
        <circle cx="60" cy="50" r="4.5" fill="#FFFBF4" />
        <circle cx="32" cy="30" r="2" fill="#FACC15" />
        <circle cx="88" cy="30" r="2" fill="#38BDF8" />
      </svg>
    );
  }

  if (themeId === 'leading-from-the-ground') {
    // Deep-rooted banyan tree & rising sun over village-town circle
    return (
      <svg viewBox="0 0 120 120" className="w-full h-full" fill="none" aria-hidden="true">
        <circle cx="60" cy="60" r="56" fill="#0D2224" />
        <circle cx="60" cy="48" r="24" fill="#FACC15" fillOpacity="0.22" />
        {/* Sun horizon */}
        <circle cx="60" cy="44" r="14" fill="#FB923C" stroke="#FFFBF4" strokeWidth="1.5" />
        {/* Banyan canopy */}
        <path d="M26 56 C24 38, 42 28, 60 32 C78 28, 96 38, 94 56 C86 64, 72 60, 60 62 C48 60, 34 64, 26 56 Z" fill="#10B981" fillOpacity="0.88" stroke="#FAF5EA" strokeWidth="1.5" />
        {/* Trunk & roots anchoring earth */}
        <path d="M55 60 V82 C48 88, 36 92, 26 92 M65 60 V82 C72 88, 84 92, 94 92 M60 60 V94" stroke="#FDE68A" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M36 58 V76 M84 58 V76" stroke="#34D399" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.8" />
      </svg>
    );
  }

  if (themeId === 'queer-joy-culture') {
    // Folk drum (dhol), rainbow ribbons & starry music sparks
    return (
      <svg viewBox="0 0 120 120" className="w-full h-full" fill="none" aria-hidden="true">
        <circle cx="60" cy="60" r="56" fill="#230E30" />
        <path d="M20 42 C46 22, 74 62, 100 34" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.7" />
        <path d="M20 52 C46 32, 74 72, 100 44" stroke="#F472B6" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.8" />
        {/* Folk Dhol Drum */}
        <ellipse cx="60" cy="68" rx="26" ry="15" transform="rotate(-14 60 68)" fill="#DB2777" stroke="#FFFBF4" strokeWidth="1.8" />
        <ellipse cx="37" cy="73" rx="6" ry="13" transform="rotate(-14 37 73)" fill="#FDE047" stroke="#1E1B4B" strokeWidth="1.4" />
        <ellipse cx="83" cy="62" rx="6" ry="13" transform="rotate(-14 83 62)" fill="#FDE047" stroke="#1E1B4B" strokeWidth="1.4" />
        <path d="M44 64 L54 78 L64 59 L74 73" stroke="#FAF5EA" strokeWidth="1.5" strokeLinejoin="round" />
        {/* Music spark */}
        <path d="M68 24 V38 M68 24 L78 21 V35" stroke="#FACC15" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="64" cy="38" r="3.5" fill="#FACC15" />
        <circle cx="75" cy="35" r="3.5" fill="#FACC15" />
      </svg>
    );
  }

  if (themeId === 'small-wins-big-changes') {
    // Rising rainbow bridge & sprouting bloom over calm ripples
    return (
      <svg viewBox="0 0 120 120" className="w-full h-full" fill="none" aria-hidden="true">
        <circle cx="60" cy="60" r="56" fill="#18122B" />
        {/* Rainbow arch */}
        <path d="M22 72 A38 38 0 0 1 98 72" stroke="#F43F5E" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M29 72 A31 31 0 0 1 91 72" stroke="#FACC15" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M36 72 A24 24 0 0 1 84 72" stroke="#2DD4BF" strokeWidth="3.5" strokeLinecap="round" />
        {/* Golden sprout in center */}
        <path d="M60 88 V56" stroke="#34D399" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M60 72 C48 68, 44 58, 52 54 C58 58, 60 66, 60 72 Z" fill="#34D399" />
        <path d="M60 66 C72 62, 76 52, 68 48 C62 52, 60 60, 60 66 Z" fill="#38BDF8" />
        <circle cx="60" cy="52" r="5" fill="#FACC15" stroke="#FFFBF4" strokeWidth="1.2" />
        {/* Calm water ripple */}
        <path d="M26 88 H94" stroke="#FAF5EA" strokeWidth="1.8" strokeOpacity="0.65" strokeLinecap="round" />
      </svg>
    );
  }

  // what-remains-unseen: Crescent moon & quiet village lantern glowing through twilight mist
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full" fill="none" aria-hidden="true">
      <circle cx="60" cy="60" r="56" fill="#0F1026" />
      <circle cx="60" cy="64" r="32" fill="#A855F7" fillOpacity="0.2" />
      {/* Crescent moon */}
      <path d="M76 24 C67 25, 63 34, 68 42 C74 49, 84 47, 89 40 C81 43, 75 38, 75 31 C75 28, 75 26, 76 24 Z" fill="#FDE047" />
      {/* Quiet twinkling stars */}
      <circle cx="34" cy="34" r="1.8" fill="#BAE6FD" />
      <circle cx="48" cy="24" r="1.4" fill="#F9A8D4" />
      <circle cx="88" cy="62" r="1.6" fill="#FDE047" />
      {/* Glowing window / lantern in twilight */}
      <path d="M44 52 C44 43, 52 38, 60 38 C68 38, 76 43, 76 52 V82 H44 Z" fill="#311042" stroke="#F472B6" strokeWidth="1.8" />
      <path d="M60 48 C65 56, 65 64, 60 68 C55 64, 55 56, 60 48 Z" fill="#FACC15" />
      <path d="M20 84 C40 76, 80 92, 100 82" stroke="#38BDF8" strokeWidth="1.8" strokeOpacity="0.65" strokeLinecap="round" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Seven Distinct Circular CBO Logo Emblems ("Andaje Logo")                */
/* -------------------------------------------------------------------------- */

export function CollectiveLogoMark({ collectiveId }: { collectiveId: CollectiveId }) {
  switch (collectiveId) {
    case 'baruipur-asraoi':
      // Shelter arch + rising hearth flame
      return (
        <svg viewBox="0 0 80 80" className="w-full h-full" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="38" fill="#2A0B18" stroke="#F43F5E" strokeWidth="2.4" />
          <path d="M18 44 L40 22 L62 44" stroke="#FACC15" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M26 44 V58 H54 V44" stroke="#FAF5EA" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M40 33 C46 41, 46 49, 40 53 C34 49, 34 41, 40 33 Z" fill="#FB923C" />
        </svg>
      );
    case 'malda-parichay':
      // Mango leaf & shining identity star
      return (
        <svg viewBox="0 0 80 80" className="w-full h-full" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="38" fill="#1E140B" stroke="#FB923C" strokeWidth="2.4" />
          <path d="M24 54 C24 32, 42 20, 58 24 C56 42, 44 58, 24 54 Z" fill="#10B981" stroke="#FAF5EA" strokeWidth="2" />
          <path d="M24 54 L52 28" stroke="#FDE047" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="52" cy="52" r="8" fill="#FB923C" stroke="#FFFBF4" strokeWidth="1.6" />
        </svg>
      );
    case 'bongaon-prantik':
      // Bridge over border river waves
      return (
        <svg viewBox="0 0 80 80" className="w-full h-full" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="38" fill="#0B2223" stroke="#2DD4BF" strokeWidth="2.4" />
          <path d="M16 46 C26 30, 54 30, 64 46" stroke="#FACC15" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M28 36 V48 M40 32 V48 M52 36 V48" stroke="#FAF5EA" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M14 54 C26 48, 38 60, 50 54 C58 50, 64 54, 68 52" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'teaser':
      // Stage spotlight rays & vibrant theatre ribbon
      return (
        <svg viewBox="0 0 80 80" className="w-full h-full" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="38" fill="#210D2F" stroke="#A855F7" strokeWidth="2.4" />
          <polygon points="40,16 18,58 62,58" fill="#FACC15" fillOpacity="0.22" />
          <circle cx="40" cy="24" r="6" fill="#FACC15" />
          <path d="M22 48 C34 38, 46 58, 58 46" stroke="#EC4899" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M22 57 H58" stroke="#FAF5EA" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'uttorer-rongdhonu':
      // Himalayan peaks beneath rainbow arc
      return (
        <svg viewBox="0 0 80 80" className="w-full h-full" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="38" fill="#0F172A" stroke="#38BDF8" strokeWidth="2.4" />
          <path d="M18 46 A22 22 0 0 1 62 46" stroke="#F43F5E" strokeWidth="3" strokeLinecap="round" />
          <path d="M24 46 A16 16 0 0 1 56 46" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" />
          <path d="M16 58 L32 38 L44 50 L54 40 L66 58 Z" fill="#0D9488" stroke="#FAF5EA" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case 'prothom-aalo':
      // Dawn sun & open book wings
      return (
        <svg viewBox="0 0 80 80" className="w-full h-full" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="38" fill="#21140B" stroke="#FACC15" strokeWidth="2.4" />
          <circle cx="40" cy="34" r="10" fill="#FACC15" />
          <path d="M40 16 V20 M24 22 L27 25 M56 22 L53 25" stroke="#FACC15" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M18 48 C28 43, 36 45, 40 50 C44 45, 52 43, 62 48 V60 C52 55, 44 57, 40 62 C36 57, 28 55, 18 60 Z" fill="#FAF5EA" stroke="#1E1B4B" strokeWidth="1.5" />
        </svg>
      );
    case 'swapnapuran':
      // Palash blossoms & paper boat sailing forward
      return (
        <svg viewBox="0 0 80 80" className="w-full h-full" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="38" fill="#0E221A" stroke="#34D399" strokeWidth="2.4" />
          <path d="M18 48 L40 24 L62 48 Z" fill="#FB923C" stroke="#FFFBF4" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M22 48 H58 L50 58 H30 Z" fill="#DB2777" stroke="#FFFBF4" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="24" cy="24" r="3" fill="#FACC15" />
          <circle cx="58" cy="26" r="2.5" fill="#38BDF8" />
        </svg>
      );
  }
}

/* -------------------------------------------------------------------------- */
/* 3. Rich Artistic Story Banner Illustration ("With a random pic")           */
/* -------------------------------------------------------------------------- */

export function StoryIllustrationBanner({
  collectiveId,
  themeId,
}: {
  collectiveId: CollectiveId;
  themeId: StoryThemeId;
}) {
  const paletteMap: Record<
    CollectiveId,
    { skyTop: string; skyBot: string; hill1: string; hill2: string; accent: string }
  > = {
    'baruipur-asraoi': {
      skyTop: '#3E0E26',
      skyBot: '#831843',
      hill1: '#1E0B1A',
      hill2: '#0F172A',
      accent: '#FB923C',
    },
    'malda-parichay': {
      skyTop: '#1F1B3A',
      skyBot: '#9A3412',
      hill1: '#0F291E',
      hill2: '#0A1914',
      accent: '#FACC15',
    },
    'bongaon-prantik': {
      skyTop: '#0B2428',
      skyBot: '#0F766E',
      hill1: '#132A2E',
      hill2: '#091519',
      accent: '#38BDF8',
    },
    teaser: {
      skyTop: '#240B36',
      skyBot: '#6D28D9',
      hill1: '#1A0B24',
      hill2: '#11071A',
      accent: '#F472B6',
    },
    'uttorer-rongdhonu': {
      skyTop: '#0F172A',
      skyBot: '#0369A1',
      hill1: '#064E3B',
      hill2: '#042F2E',
      accent: '#34D399',
    },
    'prothom-aalo': {
      skyTop: '#431407',
      skyBot: '#D97706',
      hill1: '#29100C',
      hill2: '#190A08',
      accent: '#FDE047',
    },
    swapnapuran: {
      skyTop: '#2D0E21',
      skyBot: '#BE185D',
      hill1: '#132A1C',
      hill2: '#091711',
      accent: '#FB923C',
    },
  };

  const p = paletteMap[collectiveId];

  return (
    <div className="relative w-full h-[146px] sm:h-[168px] rounded-2xl overflow-hidden border border-white/15 shadow-lg">
      <svg
        viewBox="0 0 520 180"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`storySky-${collectiveId}`} x1="0" y1="0" x2="0" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={p.skyTop} />
            <stop offset="100%" stopColor={p.skyBot} />
          </linearGradient>
        </defs>

        <rect width="520" height="180" fill={`url(#storySky-${collectiveId})`} />

        {/* Glowing Sun / Moon */}
        <circle cx="385" cy="54" r="28" fill={p.accent} fillOpacity="0.22" />
        <circle cx="385" cy="54" r="16" fill={p.accent} />

        {/* Star sparkles */}
        <circle cx="72" cy="36" r="2" fill="#FFFBF4" fillOpacity="0.8" />
        <circle cx="152" cy="24" r="1.5" fill="#FDE047" fillOpacity="0.9" />
        <circle cx="248" cy="40" r="2.2" fill="#BAE6FD" fillOpacity="0.8" />
        <circle cx="466" cy="30" r="1.8" fill="#F9A8D4" fillOpacity="0.85" />

        {/* Layered Bengal horizon hills & trees */}
        <path
          d="M0 128 C90 88, 170 116, 260 96 C340 78, 430 112, 520 88 V180 H0 Z"
          fill={p.hill1}
        />
        <path
          d="M0 144 C110 122, 230 156, 360 126 C430 110, 480 132, 520 120 V180 H0 Z"
          fill={p.hill2}
        />

        {/* Delicate river / pathway reflection */}
        <path
          d="M36 160 C160 144, 290 168, 485 152"
          stroke={p.accent}
          strokeWidth="2.2"
          strokeOpacity="0.6"
          strokeLinecap="round"
        />

        {/* Symbolic Village Hut / Collective Courtyard & Banyan Silhouette */}
        <path d="M96 132 L128 104 L160 132 Z" fill="#FB923C" stroke="#FAF5EA" strokeWidth="1.6" strokeLinejoin="round" />
        <rect x="104" y="132" width="48" height="26" fill="#0F766E" stroke="#FAF5EA" strokeWidth="1.5" />
        <rect x="122" y="139" width="12" height="19" fill="#FACC15" fillOpacity="0.85" />

        {/* Rainbow ribbon / kite or theme accent floating across sky */}
        <path
          d="M178 96 C236 62, 304 82, 344 54"
          stroke="#F472B6"
          strokeWidth="2.4"
          strokeDasharray="4 4"
          strokeLinecap="round"
        />
        {themeId === 'queer-joy-culture' ? (
          <path d="M214 54 L224 44 L234 54 L224 64 Z" fill="#FACC15" stroke="#FFFBF4" strokeWidth="1.5" />
        ) : (
          <path
            d="M208 58 C216 48, 224 52, 228 58 C234 50, 242 48, 248 54 C240 57, 234 62, 228 65 C221 62, 214 59, 208 58 Z"
            fill="#38BDF8"
            stroke="#FFFBF4"
            strokeWidth="1.2"
          />
        )}
      </svg>

      {/* Bottom Emblem Stamp Badge */}
      <div className="absolute bottom-2.5 left-3 flex items-center gap-2 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-sm border border-white/15">
        <span className="w-6 h-6 shrink-0">
          <CollectiveLogoMark collectiveId={collectiveId} />
        </span>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  ArrowLeft,
  Home,
  Compass,
  MessageSquare,
  User,
  X,
  CheckCircle2,
  Globe,
  Sparkles,
  Pause,
} from 'lucide-react';
import { PosterBackdrop } from './PosterBackdrop';
import { TopBrandBar } from './TopBrandBar';
import { CarouselCardData } from './EditorialCarousel';

export type ExplorePanelId = 'resources' | 'cbos' | 'insights' | 'website' | null;

interface ExploreScreenProps {
  lang: 'en' | 'bn';
  onToggleLang: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  isPlayingAudio: boolean;
  onToggleAudio: () => void;
  onBackHome: () => void;
  onOpenStories: () => void;
  onOpenJoin: (defaultRole?: 'cbo') => void;
  onOpenMenu: () => void;
  onSelectCategoryCard: (id: CarouselCardData['id']) => void;
}

const EXPLORE_COPY = {
  en: {
    kicker: 'OUR WORLD. OUR SPACE.',
    headline1: 'Discover.',
    headline2: 'Connect.',
    headline3: 'Become.',
    resources: {
      num: '01 · LIVELIHOODS & PATHS',
      title: 'Resources.',
      subtitle: 'Opportunities for your next move.',
      tags: 'Jobs · Health · Education · Rights',
    },
    stories: {
      num: '02 · VOICES FROM BHARAT',
      title: 'Our Stories.',
      subtitle: 'Real lives. Real voices.',
    },
    cbos: {
      num: '03 · GRASSROOTS COLLECTIVES',
      title: 'CBO Spaces.',
      subtitle: "Discover who's building change.",
    },
    insights: {
      num: '04 · LIVING KNOWLEDGE',
      title: 'Insights.',
      subtitle: 'Understand our world through shared truths.',
    },
    website: {
      kicker: '05 · BUILD YOUR DIGITAL HOME',
      title: 'Make Your Website.',
      subtitle: 'Launch a warm, welcoming page for yourself or your collective.',
    },
    nav: {
      home: 'Home',
      explore: 'Explore',
      talk: 'Talk',
      mySpace: 'My Space',
    },
  },
  bn: {
    kicker: 'আমাদের জগৎ। আমাদের জায়গা।',
    headline1: 'খুঁজে পাও।',
    headline2: 'জুড়ে থাকো।',
    headline3: 'গড়ে ওঠো।',
    resources: {
      num: '০১ · কাজ ও পথচলা',
      title: 'দরকারি খোঁজ।',
      subtitle: 'সামনে এগিয়ে যাওয়ার নানা সুযোগ।',
      tags: 'কাজ · স্বাস্থ্য · পড়াশোনা · অধিকার',
    },
    stories: {
      num: '০২ · ভারতের কণ্ঠস্বর',
      title: 'আমাদের গল্প।',
      subtitle: 'সত্যিকারের জীবন। নিজের ভাষায় কথা।',
    },
    cbos: {
      num: '০৩ · একসাথে পথচলা',
      title: 'দলের ঠিকানা।',
      subtitle: 'এলাকায় কারা বদল আনছে দেখে নাও।',
    },
    insights: {
      num: '০৪ · সহজ চিত্র ও তথ্য',
      title: 'তথ্য ও চিত্র।',
      subtitle: 'সহজ তথ্যের মাধ্যমে আমাদের জগৎকে চেনা।',
    },
    website: {
      kicker: '০৫ · নিজের ঠিকানা গড়ো',
      title: 'নিজের ওয়েবসাইট বানাও।',
      subtitle: 'নিজের বা সংগঠনের কাজ, গল্প আর যোগাযোগের সহজ পাতা তৈরি করো।',
    },
    nav: {
      home: 'নীড়',
      explore: 'ঘুরে দেখো',
      talk: 'কথা শোনো',
      mySpace: 'নিজের জায়গা',
    },
  },
} as const;

/* -------------------------------------------------------------------------- */
/* Soulful Artistic Symbolic Vector Artworks (Matches QT-BHARATH Poster Craft)*/
/* -------------------------------------------------------------------------- */

function ArtisticRootedBloomArt() {
  // Blooming lotus & rooted banyan currents with glowing seeds & lantern stars (Resources / Livelihood)
  return (
    <svg viewBox="0 0 200 120" className="w-full h-full" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="resGlow" cx="50%" cy="60%" r="55%">
          <stop offset="0%" stopColor="#FB923C" stopOpacity="0.45" />
          <stop offset="55%" stopColor="#E11D48" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#0F766E" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="lotusCenter" x1="100" y1="22" x2="100" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FACC15" />
          <stop offset="52%" stopColor="#FB923C" />
          <stop offset="100%" stopColor="#DB2777" />
        </linearGradient>
      </defs>

      <ellipse cx="100" cy="70" rx="84" ry="44" fill="url(#resGlow)" />

      {/* Flowing river ripples & rooted lines */}
      <path d="M12 96 C46 84, 78 104, 114 92 C144 82, 170 96, 192 88" stroke="#2DD4BF" strokeWidth="1.8" strokeOpacity="0.7" />
      <path d="M24 108 C62 96, 98 112, 140 100 C164 94, 180 102, 196 98" stroke="#F472B6" strokeWidth="1.4" strokeOpacity="0.55" />

      {/* Outer lotus petals */}
      <path d="M100 84 C68 80, 44 64, 46 42 C66 48, 86 64, 100 84 Z" fill="#F43F5E" fillOpacity="0.82" stroke="#FAF5EA" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M100 84 C132 80, 156 64, 154 42 C134 48, 114 64, 100 84 Z" fill="#0D9488" fillOpacity="0.86" stroke="#FAF5EA" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M100 84 C74 70, 66 44, 78 26 C92 40, 98 62, 100 84 Z" fill="#FB923C" fillOpacity="0.88" stroke="#FAF5EA" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M100 84 C126 70, 134 44, 122 26 C108 40, 102 62, 100 84 Z" fill="#38BDF8" fillOpacity="0.78" stroke="#FAF5EA" strokeWidth="1.4" strokeLinejoin="round" />

      {/* Rising central flame petal */}
      <path d="M100 84 C84 62, 86 34, 100 18 C114 34, 116 62, 100 84 Z" fill="url(#lotusCenter)" stroke="#FFFBF4" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="100" cy="54" r="4.5" fill="#FFFBF4" />

      {/* Four-point guiding stars */}
      <path d="M40 24 L42 30 L48 32 L42 34 L40 40 L38 34 L32 32 L38 30 Z" fill="#FACC15" />
      <path d="M162 20 L163.5 24.5 L168 26 L163.5 27.5 L162 32 L160.5 27.5 L156 26 L160.5 24.5 Z" fill="#FACC15" />
      <circle cx="64" cy="22" r="2" fill="#38BDF8" />
      <circle cx="138" cy="26" r="2.2" fill="#F472B6" />
    </svg>
  );
}

function ArtisticMoonlitStoriesArt() {
  // Open storybook under crescent moon with village hut, city lights & flying bird (Our Stories)
  return (
    <svg viewBox="0 0 200 120" className="w-full h-full" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="storyAura" cx="50%" cy="48%" r="55%">
          <stop offset="0%" stopColor="#A855F7" stopOpacity="0.45" />
          <stop offset="60%" stopColor="#EC4899" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#0B132B" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="100" cy="58" r="56" fill="url(#storyAura)" />
      {/* Crescent moon */}
      <path
        d="M148 22 C138 23, 134 33, 140 41 C146 48, 156 46, 161 39 C153 42, 146 37, 146 30 C146 26, 147 24, 148 22 Z"
        fill="#FACC15"
      />
      {/* Twinkling sky dots */}
      <circle cx="42" cy="26" r="1.8" fill="#FDE047" />
      <circle cx="62" cy="18" r="1.3" fill="#BAE6FD" />
      <circle cx="116" cy="20" r="1.5" fill="#F9A8D4" />

      {/* Songbird taking flight over pages */}
      <path
        d="M84 36 C92 26, 102 32, 106 39 C112 31, 122 29, 128 35 C119 38, 112 43, 106 46 C98 42, 91 39, 84 36 Z"
        fill="#38BDF8"
        stroke="#FFFBF4"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      {/* Village hut silhouette (left) */}
      <path d="M46 74 L64 56 L82 74 Z" fill="#FB923C" stroke="#FFFBF4" strokeWidth="1.4" strokeLinejoin="round" />
      <rect x="51" y="74" width="26" height="16" fill="#0D9488" stroke="#FFFBF4" strokeWidth="1.3" />
      <rect x="61" y="79" width="7" height="11" fill="#1E1B4B" />

      {/* City silhouette (right) */}
      <rect x="116" y="50" width="28" height="40" rx="2" fill="#BE185D" stroke="#FFFBF4" strokeWidth="1.4" />
      <rect x="122" y="57" width="5" height="6" fill="#FDE047" />
      <rect x="133" y="57" width="5" height="6" fill="#FDE047" />
      <rect x="122" y="68" width="5" height="6" fill="#BAE6FD" />
      <rect x="133" y="68" width="5" height="6" fill="#BAE6FD" />

      {/* Open illuminated book base */}
      <path
        d="M28 86 C54 78, 80 82, 100 94 C120 82, 146 78, 172 86 L166 106 C142 98, 118 101, 100 112 C82 101, 58 98, 34 106 Z"
        fill="#FAF5EA"
        stroke="#1E1B4B"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <line x1="100" y1="94" x2="100" y2="112" stroke="#9D174D" strokeWidth="1.6" />
    </svg>
  );
}

function ArtisticSolidarityDiyaArt() {
  // Glowing earthen lamp (Diya) surrounded by woven solidarity mandala rings (CBO Spaces)
  return (
    <svg viewBox="0 0 200 120" className="w-full h-full" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="diyaGlow" cx="50%" cy="46%" r="52%">
          <stop offset="0%" stopColor="#FDE047" stopOpacity="0.6" />
          <stop offset="45%" stopColor="#FB923C" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#0F766E" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="100" cy="56" r="54" fill="url(#diyaGlow)" />

      {/* Concentric community mandala rings */}
      <circle cx="100" cy="64" r="46" stroke="#2DD4BF" strokeWidth="1.3" strokeDasharray="4 4" strokeOpacity="0.65" />
      <circle cx="100" cy="64" r="34" stroke="#F472B6" strokeWidth="1.3" strokeOpacity="0.65" />

      {/* Intertwined protective leaves / hands wreath */}
      <path d="M52 72 C46 50, 62 34, 78 32 C68 46, 66 64, 74 82" stroke="#34D399" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M148 72 C154 50, 138 34, 122 32 C132 46, 134 64, 126 82" stroke="#38BDF8" strokeWidth="2.4" strokeLinecap="round" />

      {/* Golden Diya Flame */}
      <path
        d="M100 18 C112 34, 114 48, 100 56 C86 48, 88 34, 100 18 Z"
        fill="#FACC15"
        stroke="#FFFBF4"
        strokeWidth="1.4"
      />
      <path d="M100 30 C105 38, 105 46, 100 51 C95 46, 95 38, 100 30 Z" fill="#FFFBF4" />

      {/* Handcrafted Earthen Lamp Bowl */}
      <path
        d="M66 64 H134 C128 84, 116 94, 100 94 C84 94, 72 84, 66 64 Z"
        fill="#DB2777"
        stroke="#FFFBF4"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M74 72 C88 78, 112 78, 126 72" stroke="#FACC15" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="86" y="94" width="28" height="6" rx="3" fill="#FB923C" stroke="#FFFBF4" strokeWidth="1.2" />

      {/* District connection stars */}
      <circle cx="44" cy="40" r="3" fill="#FACC15" />
      <circle cx="156" cy="40" r="3" fill="#F472B6" />
      <circle cx="36" cy="86" r="2.2" fill="#38BDF8" />
      <circle cx="164" cy="86" r="2.2" fill="#34D399" />
    </svg>
  );
}

function ArtisticConstellationTapestryArt() {
  // Painterly rising watercolor waves + luminous woven constellation nodes across Bharat (Insights)
  return (
    <svg viewBox="0 0 200 120" className="w-full h-full" fill="none" aria-hidden="true">
      {/* Layered horizon waves */}
      <path
        d="M10 112 C40 82, 74 98, 106 72 C136 48, 166 68, 194 42 V116 H10 Z"
        fill="#0D9488"
        fillOpacity="0.38"
      />
      <path
        d="M10 116 C48 92, 86 106, 124 84 C154 68, 174 84, 194 74 V116 H10 Z"
        fill="#DB2777"
        fillOpacity="0.35"
      />

      {/* Luminous constellation links */}
      <path
        d="M30 82 L68 58 L104 68 L140 36 L172 48"
        stroke="#FACC15"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M68 58 L92 30 L140 36"
        stroke="#38BDF8"
        strokeWidth="1.5"
        strokeDasharray="3 3"
        strokeLinecap="round"
      />

      {/* Glowing District / Community Nodes */}
      {[
        { cx: 30, cy: 82, r: 5.5, fill: '#FB923C' },
        { cx: 68, cy: 58, r: 7, fill: '#F43F5E' },
        { cx: 92, cy: 30, r: 5, fill: '#38BDF8' },
        { cx: 104, cy: 68, r: 6.5, fill: '#A855F7' },
        { cx: 140, cy: 36, r: 8, fill: '#FACC15' },
        { cx: 172, cy: 48, r: 6, fill: '#34D399' },
      ].map((n, i) => (
        <g key={i}>
          <circle cx={n.cx} cy={n.cy} r={n.r + 4} fill={n.fill} fillOpacity="0.22" />
          <circle cx={n.cx} cy={n.cy} r={n.r} fill={n.fill} stroke="#FFFBF4" strokeWidth="1.6" />
        </g>
      ))}
    </svg>
  );
}

function ArtisticLoomCanvasArt() {
  // Traditional arched Jharokha window weaving vibrant queer-toned threads into a digital home (Make Your Website)
  return (
    <svg viewBox="0 0 156 112" className="w-full h-full" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="loomSilk" x1="28" y1="20" x2="132" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F43F5E" />
          <stop offset="35%" stopColor="#FB923C" />
          <stop offset="68%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#2DD4BF" />
        </linearGradient>
      </defs>

      {/* Painterly gold & teal backdrop aura */}
      <circle cx="88" cy="56" r="46" fill="#EC4899" fillOpacity="0.24" />

      {/* Arched Jharokha Browser Frame */}
      <path
        d="M36 96 V50 C36 28, 56 14, 78 14 C100 14, 120 28, 120 50 V96 Z"
        fill="#160710"
        stroke="url(#loomSilk)"
        strokeWidth="2.6"
      />
      {/* Rainbow woven threads inside the window */}
      <path d="M44 46 H112" stroke="#FACC15" strokeWidth="1.8" strokeOpacity="0.85" />
      <circle cx="56" cy="36" r="2.2" fill="#F43F5E" />
      <circle cx="64" cy="36" r="2.2" fill="#FACC15" />
      <circle cx="72" cy="36" r="2.2" fill="#2DD4BF" />

      {/* Rising lotus crest + luminous woven horizontal bands inside canvas */}
      <path d="M52 72 C64 56, 92 56, 104 72" stroke="#38BDF8" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M50 82 H106" stroke="#F472B6" strokeWidth="3" strokeLinecap="round" />
      <path d="M58 90 H98" stroke="#34D399" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="78" cy="58" r="5" fill="#FACC15" stroke="#FFFBF4" strokeWidth="1.4" />

      {/* Sparkling creative strokes */}
      <path d="M18 34 L24 38 M14 48 L22 48 M132 32 L140 28 M136 46 L144 48" stroke="#FACC15" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Main Explore Screen Component (Unified with QT-BHARATH Poster Aesthetic)   */
/* -------------------------------------------------------------------------- */

const RAINBOW_FRAME =
  'linear-gradient(135deg, #F43F5E 0%, #FB923C 24%, #FACC15 48%, #34D399 74%, #38BDF8 88%, #A855F7 100%)';

export function ExploreScreen({
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  isPlayingAudio,
  onToggleAudio,
  onBackHome,
  onOpenStories,
  onOpenJoin,
  onOpenMenu,
  onSelectCategoryCard,
}: ExploreScreenProps) {
  const isLight = theme === 'light';
  const c = EXPLORE_COPY[lang];

  const [activePanel, setActivePanel] = useState<ExplorePanelId>(null);

  // Interactive state for "Make Your Website" builder panel
  const [siteType, setSiteType] = useState<'cbo' | 'personal' | 'skills'>('cbo');
  const [siteTitle, setSiteTitle] = useState('');
  const [sitePlace, setSitePlace] = useState('');
  const [siteAccent, setSiteAccent] = useState<'pink' | 'teal' | 'lime'>('pink');
  const [siteSaved, setSiteSaved] = useState(false);

  const navBarClass = isLight
    ? 'bg-[#FFFFFF]/95 border-[#E2DCD2] text-[#0F172A]'
    : 'bg-[#160710]/94 border-[#F472B6]/22 text-[#FAF5EA]';

  const handleSaveWebsite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!siteTitle.trim()) return;
    setSiteSaved(true);
  };

  return (
    <div
      className={`viewport-lock w-full flex flex-col relative overflow-hidden transition-colors duration-300 ${
        isLight ? 'bg-[#F7F4EF] text-[#0F172A]' : 'bg-[#160710] text-[#FAF5EA]'
      }`}
    >
      {/* Shared Artistic Watercolor & Contour Backdrop (Same as Home Page) */}
      <PosterBackdrop theme={theme} />

      {/* Shared Unified Top Strip (QT-BHARATH Octopus Logo + Theme + English/বাংলা + Menu) */}
      <TopBrandBar
        lang={lang}
        onToggleLang={onToggleLang}
        theme={theme}
        onToggleTheme={onToggleTheme}
        onLogoClick={onBackHome}
        onOpenMenu={onOpenMenu}
      />

      {/* Zero-Scroll Artistic Bento Canvas */}
      <div className="relative z-10 flex-1 min-h-0 overflow-hidden px-3.5 sm:px-6 py-1.5 sm:py-3 flex flex-col">
        <div className="max-w-4xl w-full h-full mx-auto flex flex-col gap-2 sm:gap-3">
          {/* Editorial 3-Color Headline Row (Matches Home Page Typography & Ink Palette) */}
          <div className="shrink-0 flex items-end justify-between gap-2">
            <div className="min-w-0">
              <p
                className={`text-[8.5px] sm:text-[10.5px] font-bold tracking-[0.14em] uppercase truncate ${
                  isLight ? 'text-[#9D174D]' : 'text-[#F9A8D4]'
                }`}
              >
                {c.kicker}
              </p>
              <h1 className="font-serif text-[18px] sm:text-[27px] font-extrabold leading-tight tracking-tight mt-0.5 flex flex-wrap gap-x-1.5 sm:gap-x-2">
                <span className={isLight ? 'text-[#0F172A]' : 'text-[#FAF5EA]'}>{c.headline1}</span>
                <span className={isLight ? 'text-[#BE185D]' : 'text-[#F472B6]'}>{c.headline2}</span>
                <span className={isLight ? 'text-[#0F766E]' : 'text-[#2DD4BF]'}>{c.headline3}</span>
              </h1>
            </div>

            <button
              type="button"
              onClick={onBackHome}
              className={`shrink-0 inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full border text-[11px] sm:text-xs font-bold cursor-pointer transition-colors ${
                isLight
                  ? 'bg-[#FFFFFF] border-[#E2DCD2] text-[#0F172A] hover:bg-[#FAF8F5] shadow-xs'
                  : 'bg-[#1D0B18]/90 border-[#F472B6]/30 text-[#FAF5EA] hover:bg-[#2B1225]'
              }`}
            >
              <ArrowLeft className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span>{lang === 'bn' ? 'ফিরে যাও' : 'Back'}</span>
            </button>
          </div>

          {/* 5-Box Artistic Gallery Grid (Proportional Rows — Zero Page Scroll) */}
          <div className="flex-1 min-h-0 grid grid-cols-2 lg:grid-cols-4 grid-rows-[minmax(0,1fr)_minmax(0,1fr)_auto] lg:grid-rows-[minmax(0,1fr)_auto] gap-2 sm:gap-3.5 lg:max-h-[540px] lg:my-auto">
            {/* BOX 1: Resources. */}
            <motion.button
              type="button"
              onClick={() => setActivePanel('resources')}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              style={{ background: RAINBOW_FRAME }}
              className={`min-h-0 h-full p-[1.5px] rounded-[20px] sm:rounded-[22px] text-left cursor-pointer transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F472B6] ${
                isLight
                  ? 'shadow-[0_10px_24px_-10px_rgba(190,24,93,0.18)]'
                  : 'shadow-[0_12px_28px_-8px_rgba(0,0,0,0.75)]'
              }`}
            >
              <div
                className={`h-full w-full min-h-0 rounded-[18.5px] sm:rounded-[20.5px] p-2.5 sm:p-3.5 flex flex-col justify-between overflow-hidden relative ${
                  isLight
                    ? 'bg-gradient-to-br from-[#FFFDF9] via-[#FFF6F0] to-[#FFE8DF] text-[#0F172A]'
                    : 'bg-gradient-to-b from-[#2A0E1E] via-[#1A0B17] to-[#120A16] text-[#FAF5EA]'
                }`}
              >
                <div className="relative z-10 shrink-0 flex items-start justify-between gap-1.5">
                  <div className="min-w-0">
                    <p
                      className={`text-[7.5px] sm:text-[9px] font-bold tracking-[0.11em] uppercase truncate ${
                        isLight ? 'text-[#C2410C]' : 'text-[#FB923C]'
                      }`}
                    >
                      {c.resources.num}
                    </p>
                    <h2 className="font-serif text-[15px] sm:text-[19px] font-extrabold leading-tight mt-0.5 truncate">
                      {c.resources.title}
                    </h2>
                    <p
                      className={`text-[10px] sm:text-[11.5px] font-medium mt-0.5 leading-snug line-clamp-2 ${
                        isLight ? 'text-[#1E293B]' : 'text-[#FAF5EA]/82'
                      }`}
                    >
                      {c.resources.subtitle}
                    </p>
                    <p
                      className={`hidden sm:block text-[9px] sm:text-[10px] font-bold mt-1 truncate ${
                        isLight ? 'text-[#9D174D]' : 'text-[#F9A8D4]'
                      }`}
                    >
                      {c.resources.tags}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full border flex items-center justify-center shrink-0 ${
                      isLight
                        ? 'bg-[#FFFFFF] border-[#E2DCD2] text-[#0F172A]'
                        : 'bg-white/10 border-white/15 text-[#FAF5EA]'
                    }`}
                  >
                    <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </span>
                </div>

                <div className="flex-1 min-h-0 w-full flex items-end justify-center pt-1">
                  <div className="w-full h-full max-h-[82px] sm:max-h-[120px]">
                    <ArtisticRootedBloomArt />
                  </div>
                </div>
              </div>
            </motion.button>

            {/* BOX 2: Our Stories. */}
            <motion.button
              type="button"
              onClick={onOpenStories}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              style={{ background: RAINBOW_FRAME }}
              className={`min-h-0 h-full p-[1.5px] rounded-[20px] sm:rounded-[22px] text-left cursor-pointer transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F472B6] ${
                isLight
                  ? 'shadow-[0_10px_24px_-10px_rgba(109,40,217,0.16)]'
                  : 'shadow-[0_12px_28px_-8px_rgba(0,0,0,0.75)]'
              }`}
            >
              <div
                className={`h-full w-full min-h-0 rounded-[18.5px] sm:rounded-[20.5px] p-2.5 sm:p-3.5 flex flex-col justify-between overflow-hidden relative ${
                  isLight
                    ? 'bg-gradient-to-br from-[#FFFDF9] via-[#F7F3FF] to-[#EDE5FF] text-[#0F172A]'
                    : 'bg-gradient-to-b from-[#1E1033] via-[#160B22] to-[#110C1A] text-[#FAF5EA]'
                }`}
              >
                <div className="relative z-10 shrink-0 flex items-start justify-between gap-1.5">
                  <div className="min-w-0">
                    <p
                      className={`text-[7.5px] sm:text-[9px] font-bold tracking-[0.11em] uppercase truncate ${
                        isLight ? 'text-[#6D28D9]' : 'text-[#C4B5FD]'
                      }`}
                    >
                      {c.stories.num}
                    </p>
                    <h2 className="font-serif text-[15px] sm:text-[19px] font-extrabold leading-tight mt-0.5 truncate">
                      {c.stories.title}
                    </h2>
                    <p
                      className={`text-[10px] sm:text-[11.5px] font-medium mt-0.5 leading-snug line-clamp-2 ${
                        isLight ? 'text-[#1E293B]' : 'text-[#FAF5EA]/82'
                      }`}
                    >
                      {c.stories.subtitle}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full border flex items-center justify-center shrink-0 ${
                      isLight
                        ? 'bg-[#FFFFFF] border-[#E2DCD2] text-[#0F172A]'
                        : 'bg-white/10 border-white/15 text-[#FAF5EA]'
                    }`}
                  >
                    <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </span>
                </div>

                <div className="flex-1 min-h-0 w-full flex items-end justify-center pt-1">
                  <div className="w-full h-full max-h-[84px] sm:max-h-[124px]">
                    <ArtisticMoonlitStoriesArt />
                  </div>
                </div>
              </div>
            </motion.button>

            {/* BOX 3: CBO Spaces. */}
            <motion.button
              type="button"
              onClick={() => setActivePanel('cbos')}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              style={{ background: RAINBOW_FRAME }}
              className={`min-h-0 h-full p-[1.5px] rounded-[20px] sm:rounded-[22px] text-left cursor-pointer transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF] ${
                isLight
                  ? 'shadow-[0_10px_24px_-10px_rgba(15,118,110,0.18)]'
                  : 'shadow-[0_12px_28px_-8px_rgba(0,0,0,0.75)]'
              }`}
            >
              <div
                className={`h-full w-full min-h-0 rounded-[18.5px] sm:rounded-[20.5px] p-2.5 sm:p-3.5 flex flex-col justify-between overflow-hidden relative ${
                  isLight
                    ? 'bg-gradient-to-br from-[#FFFDF9] via-[#EEFAF7] to-[#D9F3EC] text-[#0F172A]'
                    : 'bg-gradient-to-b from-[#0C2526] via-[#0B171B] to-[#120D18] text-[#FAF5EA]'
                }`}
              >
                <div className="relative z-10 shrink-0 flex items-start justify-between gap-1.5">
                  <div className="min-w-0">
                    <p
                      className={`text-[7.5px] sm:text-[9px] font-bold tracking-[0.11em] uppercase truncate ${
                        isLight ? 'text-[#0F766E]' : 'text-[#5EEAD4]'
                      }`}
                    >
                      {c.cbos.num}
                    </p>
                    <h2 className="font-serif text-[15px] sm:text-[19px] font-extrabold leading-tight mt-0.5 truncate">
                      {c.cbos.title}
                    </h2>
                    <p
                      className={`text-[10px] sm:text-[11.5px] font-medium mt-0.5 leading-snug line-clamp-2 ${
                        isLight ? 'text-[#1E293B]' : 'text-[#FAF5EA]/82'
                      }`}
                    >
                      {c.cbos.subtitle}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full border flex items-center justify-center shrink-0 ${
                      isLight
                        ? 'bg-[#FFFFFF] border-[#E2DCD2] text-[#0F172A]'
                        : 'bg-white/10 border-white/15 text-[#FAF5EA]'
                    }`}
                  >
                    <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </span>
                </div>

                <div className="flex-1 min-h-0 w-full flex items-end justify-center pt-1">
                  <div className="w-full h-full max-h-[82px] sm:max-h-[120px]">
                    <ArtisticSolidarityDiyaArt />
                  </div>
                </div>
              </div>
            </motion.button>

            {/* BOX 4: Insights. */}
            <motion.button
              type="button"
              onClick={() => setActivePanel('insights')}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              style={{ background: RAINBOW_FRAME }}
              className={`min-h-0 h-full p-[1.5px] rounded-[20px] sm:rounded-[22px] text-left cursor-pointer transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15] ${
                isLight
                  ? 'shadow-[0_10px_24px_-10px_rgba(180,83,9,0.16)]'
                  : 'shadow-[0_12px_28px_-8px_rgba(0,0,0,0.75)]'
              }`}
            >
              <div
                className={`h-full w-full min-h-0 rounded-[18.5px] sm:rounded-[20.5px] p-2.5 sm:p-3.5 flex flex-col justify-between overflow-hidden relative ${
                  isLight
                    ? 'bg-gradient-to-br from-[#FFFDF9] via-[#FFF8E6] to-[#FDECC8] text-[#0F172A]'
                    : 'bg-gradient-to-b from-[#251319] via-[#190D16] to-[#110E19] text-[#FAF5EA]'
                }`}
              >
                <div className="relative z-10 shrink-0 flex items-start justify-between gap-1.5">
                  <div className="min-w-0">
                    <p
                      className={`text-[7.5px] sm:text-[9px] font-bold tracking-[0.11em] uppercase truncate ${
                        isLight ? 'text-[#B45309]' : 'text-[#FACC15]'
                      }`}
                    >
                      {c.insights.num}
                    </p>
                    <h2 className="font-serif text-[15px] sm:text-[19px] font-extrabold leading-tight mt-0.5 truncate">
                      {c.insights.title}
                    </h2>
                    <p
                      className={`text-[10px] sm:text-[11.5px] font-medium mt-0.5 leading-snug line-clamp-2 ${
                        isLight ? 'text-[#1E293B]' : 'text-[#FAF5EA]/82'
                      }`}
                    >
                      {c.insights.subtitle}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full border flex items-center justify-center shrink-0 ${
                      isLight
                        ? 'bg-[#FFFFFF] border-[#E2DCD2] text-[#0F172A]'
                        : 'bg-white/10 border-white/15 text-[#FAF5EA]'
                    }`}
                  >
                    <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </span>
                </div>

                <div className="flex-1 min-h-0 w-full flex items-end justify-center pt-1">
                  <div className="w-full h-full max-h-[82px] sm:max-h-[120px]">
                    <ArtisticConstellationTapestryArt />
                  </div>
                </div>
              </div>
            </motion.button>

            {/* BOX 5 (Featured Full-Width Banner): Make Your Website. */}
            <motion.button
              type="button"
              onClick={() => {
                setSiteSaved(false);
                setActivePanel('website');
              }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.99 }}
              style={{ background: RAINBOW_FRAME }}
              className={`col-span-2 lg:col-span-4 shrink-0 p-[1.5px] rounded-[20px] sm:rounded-[24px] text-left cursor-pointer transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15] ${
                isLight
                  ? 'shadow-[0_12px_28px_-10px_rgba(190,24,93,0.22)]'
                  : 'shadow-[0_14px_32px_-10px_rgba(0,0,0,0.82)]'
              }`}
            >
              <div
                className={`w-full rounded-[18.5px] sm:rounded-[22.5px] px-3 py-2.5 sm:px-5 sm:py-3.5 flex items-center justify-between gap-2.5 sm:gap-3 overflow-hidden relative ${
                  isLight
                    ? 'bg-gradient-to-r from-[#FFFDF9] via-[#FDF2F8] to-[#ECFDF5] text-[#0F172A]'
                    : 'bg-gradient-to-r from-[#380D29] via-[#220E24] to-[#0D2527] text-[#FAF5EA]'
                }`}
              >
                <div className="relative z-10 min-w-0 flex-1">
                  <p
                    className={`text-[8px] sm:text-[10px] font-bold tracking-[0.13em] uppercase truncate ${
                      isLight ? 'text-[#BE185D]' : 'text-[#FACC15]'
                    }`}
                  >
                    {c.website.kicker}
                  </p>
                  <div className="flex items-center gap-1.5 sm:gap-2 mt-0.5">
                    <h2 className="font-serif text-[16px] sm:text-xl font-extrabold leading-tight truncate">
                      {c.website.title}
                    </h2>
                    <span
                      aria-hidden="true"
                      className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-to-r from-[#E11D48] to-[#DB2777] text-white flex items-center justify-center shrink-0 shadow-xs"
                    >
                      <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    </span>
                  </div>
                  <p
                    className={`text-[10.5px] sm:text-xs mt-0.5 leading-snug max-w-xl line-clamp-1 sm:line-clamp-2 ${
                      isLight ? 'text-[#1E293B]' : 'text-[#FAF5EA]/85'
                    }`}
                  >
                    {c.website.subtitle}
                  </p>
                </div>

                <div className="shrink-0 w-[86px] sm:w-[132px] h-[60px] sm:h-[86px] -mr-1 -my-1">
                  <ArtisticLoomCanvasArt />
                </div>
              </div>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Pinned Compact Bottom Tab Bar (Inside Flex Column — Never Causes Scroll) */}
      <nav
        aria-label="Explore navigation"
        className={`relative z-30 shrink-0 border-t backdrop-blur-md transition-colors ${navBarClass}`}
      >
        <div className="max-w-lg mx-auto grid grid-cols-4 h-12 sm:h-13">
          <button
            type="button"
            onClick={onBackHome}
            className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold opacity-80 hover:opacity-100 cursor-pointer transition-opacity"
          >
            <Home className="w-4 h-4" />
            <span>{c.nav.home}</span>
          </button>

          <button
            type="button"
            onClick={() => setActivePanel(null)}
            className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold cursor-pointer"
          >
            <span
              className={`w-8 h-5 rounded-full flex items-center justify-center ${
                isLight
                  ? 'bg-gradient-to-r from-[#0F766E] to-[#0369A1] text-white'
                  : 'bg-gradient-to-r from-[#E11D48] to-[#DB2777] text-white'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
            </span>
            <span className={isLight ? 'text-[#0F766E]' : 'text-[#F9A8D4]'}>{c.nav.explore}</span>
          </button>

          <button
            type="button"
            onClick={onToggleAudio}
            className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold cursor-pointer transition-opacity ${
              isPlayingAudio ? 'opacity-100 text-[#EC4899]' : 'opacity-80 hover:opacity-100'
            }`}
          >
            {isPlayingAudio ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <MessageSquare className="w-4 h-4" />
            )}
            <span>{isPlayingAudio ? (lang === 'bn' ? 'শুনছো' : 'Playing') : c.nav.talk}</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenJoin()}
            className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold opacity-80 hover:opacity-100 cursor-pointer transition-opacity"
          >
            <User className="w-4 h-4" />
            <span>{c.nav.mySpace}</span>
          </button>
        </div>
      </nav>

      {/* Interactive Detail Sheet When Any of the 5 Bento Cards Is Tapped */}
      <AnimatePresence>
        {activePanel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/65 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={() => setActivePanel(null)}
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ y: 28, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 24, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className={`w-full sm:max-w-md max-h-[84dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl border p-5 sm:p-6 relative ${
                isLight
                  ? 'bg-[#FFFFFF] border-[#E2DCD2] text-[#0F172A] shadow-2xl'
                  : 'bg-[#1B0B17] border-[#F472B6]/30 text-[#FAF5EA] shadow-2xl'
              }`}
            >
              <button
                type="button"
                onClick={() => setActivePanel(null)}
                aria-label="Close panel"
                className={`absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition-colors ${
                  isLight
                    ? 'text-[#1E293B] hover:bg-[#0F172A]/8'
                    : 'text-[#FAF5EA]/80 hover:bg-white/10'
                }`}
              >
                <X className="w-4 h-4" />
              </button>

              {activePanel === 'resources' && (
                <div className="space-y-3.5 pr-2">
                  <p className="text-[10.5px] font-bold tracking-[0.14em] uppercase text-[#DB2777]">
                    QT-BHARATH
                  </p>
                  <h2 className="font-serif text-2xl font-extrabold">{c.resources.title}</h2>
                  <p className={`text-sm ${isLight ? 'text-[#1E293B]' : 'text-[#FAF5EA]/80'}`}>
                    {lang === 'bn'
                      ? 'যে বিষয় নিয়ে জানতে চাও, নিচ থেকে বেছে নাও:'
                      : 'Choose any track below to explore guides, contacts, and support:'}
                  </p>
                  <div className="grid grid-cols-1 gap-2.5 pt-1">
                    {(
                      [
                        {
                          id: 'jobs',
                          en: 'Livelihoods & Jobs — Skills & inclusive workplaces',
                          bn: 'কাজ ও জীবিকা — সম্মানজনক কাজের সুযোগ ও স্কিল শেখা',
                        },
                        {
                          id: 'education',
                          en: 'Education — Scholarships, study groups & guides',
                          bn: 'পড়াশোনা ও কাজের খবর — সহজ ভাষার গাইড ও সাহায্য',
                        },
                        {
                          id: 'healthcare',
                          en: 'Healthcare — Affirming doctors & safe listening spaces',
                          bn: 'যত্ন ও পাশে থাকা — আপন ডাক্তার ও মন খুলে কথা বলা',
                        },
                        {
                          id: 'rights',
                          en: 'Rights & ID — TG cards, district peer collectives',
                          bn: 'আমাদের অধিকার ও কাগজপত্র — জেলার দল ও আইনি সুরক্ষা',
                        },
                      ] as const
                    ).map((track) => (
                      <button
                        key={track.id}
                        type="button"
                        onClick={() => {
                          setActivePanel(null);
                          onSelectCategoryCard(track.id);
                        }}
                        className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                          isLight
                            ? 'bg-[#FAF8F5] border-[#E2DCD2] hover:border-[#DB2777]'
                            : 'bg-[#120710] border-[#F472B6]/20 hover:border-[#F472B6]/60'
                        }`}
                      >
                        <span className="text-xs sm:text-sm font-semibold leading-snug">
                          {lang === 'bn' ? track.bn : track.en}
                        </span>
                        <ArrowUpRight className="w-4 h-4 shrink-0 text-[#EC4899]" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activePanel === 'cbos' && (
                <div className="space-y-3.5 pr-2">
                  <p className="text-[10.5px] font-bold tracking-[0.14em] uppercase text-[#0F766E]">
                    {lang === 'bn' ? 'একসাথে এগিয়ে চলা' : 'GRASSROOTS COLLECTIVES'}
                  </p>
                  <h2 className="font-serif text-2xl font-extrabold">{c.cbos.title}</h2>
                  <p className={`text-sm ${isLight ? 'text-[#1E293B]' : 'text-[#FAF5EA]/80'}`}>
                    {lang === 'bn'
                      ? 'জেলার সংগঠন, বন্ধুদের দল ও স্থানীয় মানুষজন মিলে কীভাবে সবার পাশে দাঁড়াচ্ছেন।'
                      : 'Local Community-Based Organizations (CBOs) and collectives creating safe, practical change across districts.'}
                  </p>
                  <div className="space-y-2.5">
                    {[
                      {
                        name: lang === 'bn' ? 'জেলার বন্ধু জোট' : 'District Peer Collectives',
                        detail:
                          lang === 'bn'
                            ? 'কাছাকাছি থাকা মানুষদের বিপদে-আপদে পাশে থাকা ও জরুরি যোগাযোগ।'
                            : 'Immediate local peer support, safe check-ins, and mutual aid.',
                      },
                      {
                        name: lang === 'bn' ? 'কাজ ও শেখার আসর' : 'Skill & Micro-Grant Circles',
                        detail:
                          lang === 'bn'
                            ? 'নতুন কাজ শেখা আর ছোট ব্যবসা দাঁড় করানোর দলগত উদ্যোগ।'
                            : 'Vocational workshops and shared community micro-enterprise support.',
                      },
                    ].map((cbo, i) => (
                      <div
                        key={i}
                        className={`p-3.5 rounded-2xl border ${
                          isLight
                            ? 'bg-[#FAF8F5] border-[#E2DCD2]'
                            : 'bg-[#120710] border-[#F472B6]/20'
                        }`}
                      >
                        <p className="font-serif text-sm font-bold">{cbo.name}</p>
                        <p className={`text-xs mt-0.5 ${isLight ? 'text-[#334155]' : 'text-[#FAF5EA]/75'}`}>
                          {cbo.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setActivePanel(null);
                      onOpenJoin('cbo');
                    }}
                    className="w-full py-2.5 rounded-full bg-gradient-to-r from-[#E11D48] to-[#DB2777] text-white text-sm font-semibold cursor-pointer"
                  >
                    {lang === 'bn' ? 'সিবিও (CBO) হিসেবে যোগ দাও' : 'Join us as a CBO'}
                  </button>
                </div>
              )}

              {activePanel === 'insights' && (
                <div className="space-y-3.5 pr-2">
                  <p className="text-[10.5px] font-bold tracking-[0.14em] uppercase text-[#EA580C]">
                    {lang === 'bn' ? 'সহজ তথ্য' : 'COMMUNITY INSIGHTS'}
                  </p>
                  <h2 className="font-serif text-2xl font-extrabold">{c.insights.title}</h2>
                  <p className={`text-sm ${isLight ? 'text-[#1E293B]' : 'text-[#FAF5EA]/80'}`}>
                    {lang === 'bn'
                      ? 'গ্রাম, মফস্বল ও শহরের মানুষদের সবচেয়ে জরুরি চাহিদাগুলো এক নজরে।'
                      : 'Snapshot of community priorities gathered across rural, mofussil, and urban outreach.'}
                  </p>
                  <div className="space-y-2.5">
                    {[
                      {
                        label: lang === 'bn' ? 'কাজ ও নিজের পায়ে দাঁড়ানো' : 'Livelihoods & Skill Training',
                        pct: 86,
                        color: '#DB2777',
                      },
                      {
                        label: lang === 'bn' ? 'আপন ডাক্তার ও মনের স্বাস্থ্য' : 'Affirming Healthcare Access',
                        pct: 78,
                        color: '#0F766E',
                      },
                      {
                        label: lang === 'bn' ? 'পরিচয়পত্র ও আইনি সাহায্য' : 'TG Card & Legal Guidance',
                        pct: 71,
                        color: '#6366F1',
                      },
                      {
                        label: lang === 'bn' ? 'নিজের ভাষায় পড়াশোনা' : 'Multilingual Learning',
                        pct: 64,
                        color: '#D97706',
                      },
                    ].map((bar) => (
                      <div key={bar.label} className="space-y-1">
                        <div className="flex items-center justify-between text-xs font-semibold">
                          <span>{bar.label}</span>
                          <span className="font-mono tabular-nums">{bar.pct}%</span>
                        </div>
                        <div
                          className={`h-2 rounded-full overflow-hidden ${
                            isLight ? 'bg-[#E2DCD2]' : 'bg-white/10'
                          }`}
                        >
                          <div
                            className="h-full rounded-full"
                            style={{ width: `${bar.pct}%`, backgroundColor: bar.color }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activePanel === 'website' && (
                <div className="space-y-3.5 pr-2">
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-[#EC4899]" />
                    <p className="text-[10.5px] font-bold tracking-[0.14em] uppercase text-[#EC4899]">
                      {c.website.kicker}
                    </p>
                  </div>
                  <h2 className="font-serif text-2xl font-extrabold">{c.website.title}</h2>

                  {siteSaved ? (
                    <div className="py-4 text-center space-y-3">
                      <CheckCircle2 className="w-10 h-10 text-[#22C55E] mx-auto" />
                      <h3 className="font-serif text-lg font-bold">
                        {lang === 'bn'
                          ? `"${siteTitle}" পাতাটির খসড়া তৈরি!`
                          : `"${siteTitle}" Starter Page Ready`}
                      </h3>
                      <p className={`text-xs sm:text-sm leading-relaxed ${isLight ? 'text-[#334155]' : 'text-[#FAF5EA]/80'}`}>
                        {lang === 'bn'
                          ? 'এখনই নিজের জায়গা বানাতে যুক্ত হও যাতে আমরা এটিকে লাইভ করতে পারি।'
                          : 'Complete your member or CBO profile to publish and customize your live space.'}
                      </p>
                      <div className="flex items-center gap-2.5 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            setActivePanel(null);
                            onOpenJoin(siteType === 'cbo' ? 'cbo' : undefined);
                          }}
                          className="flex-1 py-2.5 rounded-full bg-gradient-to-r from-[#E11D48] to-[#DB2777] text-white text-sm font-semibold cursor-pointer"
                        >
                          {lang === 'bn' ? 'এখন যুক্ত হও' : 'Claim & Continue'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setSiteSaved(false)}
                          className={`px-4 py-2.5 rounded-full border text-xs font-semibold cursor-pointer ${
                            isLight
                              ? 'bg-[#FAF8F5] border-[#CBD5E1] text-[#0F172A]'
                              : 'bg-[#2B1424] border-white/30 text-white'
                          }`}
                        >
                          {lang === 'bn' ? 'বদলাও' : 'Edit'}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSaveWebsite} className="space-y-3.5">
                      <p className={`text-xs sm:text-sm ${isLight ? 'text-[#1E293B]' : 'text-[#FAF5EA]/80'}`}>
                        {c.website.subtitle}
                      </p>

                      {/* Starter Template Picker */}
                      <div className="grid grid-cols-3 gap-1.5">
                        {(
                          [
                            { id: 'cbo', en: 'Collective / CBO', bn: 'সংগঠন (CBO)' },
                            { id: 'personal', en: 'My Story', bn: 'নিজের গল্প' },
                            { id: 'skills', en: 'Skills & Work', bn: 'কাজ ও স্কিল' },
                          ] as const
                        ).map((tpl) => (
                          <button
                            key={tpl.id}
                            type="button"
                            onClick={() => setSiteType(tpl.id)}
                            className={`py-2 px-2 rounded-xl border text-[11px] font-bold transition-all cursor-pointer ${
                              siteType === tpl.id
                                ? 'bg-gradient-to-r from-[#DB2777] to-[#BE185D] border-transparent text-white'
                                : isLight
                                  ? 'bg-[#FAF8F5] border-[#E2DCD2] text-[#0F172A]'
                                  : 'bg-[#120710] border-white/15 text-[#FAF5EA]/80'
                            }`}
                          >
                            {lang === 'bn' ? tpl.bn : tpl.en}
                          </button>
                        ))}
                      </div>

                      <div>
                        <label className="block text-xs font-semibold mb-1">
                          {lang === 'bn' ? 'নিজের বা সংগঠনের নাম' : 'Page / Collective Name'}
                        </label>
                        <input
                          type="text"
                          required
                          value={siteTitle}
                          onChange={(e) => setSiteTitle(e.target.value)}
                          placeholder={
                            lang === 'bn' ? 'যেমন: বন্ধন দল বা নিজের নাম' : 'e.g. Asha Collective or Your Name'
                          }
                          className={`w-full px-3.5 py-2 rounded-xl border text-sm focus:outline-none focus:border-[#DB2777] ${
                            isLight
                              ? 'bg-[#FAF8F5] border-[#E2DCD2] text-[#0F172A]'
                              : 'bg-[#090408] border-white/20 text-white'
                          }`}
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold mb-1">
                          {lang === 'bn' ? 'শহর বা জেলা' : 'District / Town'}
                        </label>
                        <input
                          type="text"
                          value={sitePlace}
                          onChange={(e) => setSitePlace(e.target.value)}
                          placeholder={lang === 'bn' ? 'যেমন: বর্ধমান বা কলকাতা' : 'e.g. Bankura or Kolkata'}
                          className={`w-full px-3.5 py-2 rounded-xl border text-sm focus:outline-none focus:border-[#DB2777] ${
                            isLight
                              ? 'bg-[#FAF8F5] border-[#E2DCD2] text-[#0F172A]'
                              : 'bg-[#090408] border-white/20 text-white'
                          }`}
                        />
                      </div>

                      {/* Live Mini Preview Strip */}
                      <div
                        className="rounded-2xl p-3 text-white flex items-center justify-between gap-2"
                        style={{
                          background:
                            siteAccent === 'pink'
                              ? 'linear-gradient(135deg, #BE185D 0%, #4C1D95 100%)'
                              : siteAccent === 'teal'
                                ? 'linear-gradient(135deg, #0F766E 0%, #0369A1 100%)'
                                : 'linear-gradient(135deg, #3F6212 0%, #1E293B 100%)',
                        }}
                      >
                        <div className="min-w-0">
                          <p className="text-[9.5px] uppercase tracking-wider text-white/80 font-bold flex items-center gap-1">
                            <Sparkles className="w-3 h-3" />
                            <span>{sitePlace.trim() || (lang === 'bn' ? 'ভারত' : 'India')}</span>
                          </p>
                          <p className="font-serif text-sm font-bold truncate mt-0.5">
                            {siteTitle.trim() ||
                              (lang === 'bn' ? 'নিজের পাতার শিরোনাম' : 'Your Website Title')}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          {(['pink', 'teal', 'lime'] as const).map((col) => (
                            <button
                              key={col}
                              type="button"
                              aria-label={`Select ${col} palette`}
                              onClick={() => setSiteAccent(col)}
                              className={`w-4 h-4 rounded-full border-2 cursor-pointer ${
                                siteAccent === col ? 'border-white scale-110' : 'border-white/40'
                              }`}
                              style={{
                                backgroundColor:
                                  col === 'pink' ? '#EC4899' : col === 'teal' ? '#14B8A6' : '#BEF264',
                              }}
                            />
                          ))}
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full py-2.5 rounded-full bg-gradient-to-r from-[#E11D48] to-[#DB2777] text-white font-serif text-sm font-semibold cursor-pointer"
                      >
                        {lang === 'bn' ? 'ওয়েবসাইট তৈরি করো' : 'Create My Starter Site'}
                      </button>
                    </form>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

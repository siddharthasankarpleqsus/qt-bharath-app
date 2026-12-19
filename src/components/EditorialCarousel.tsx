import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { QTBharathLogo } from './BrandEmblems';

export interface CarouselCardData {
  id: 'jobs' | 'education' | 'healthcare' | 'rights' | 'voices';
  num: string;
  tag: string;
  title: string;
  description: string;
  accent: string;
}

export const CAROUSEL_CARDS: Record<'en' | 'bn', CarouselCardData[]> = {
  en: [
    {
      id: 'jobs',
      num: '01',
      tag: '01 · LIVELIHOODS & JOBS',
      title: 'Inclusive Workplaces',
      description: 'Dignified career paths, vocational skills & grassroots fellowships.',
      accent: '#FB923C',
    },
    {
      id: 'education',
      num: '02',
      tag: '02 · EDUCATION & SKILLS',
      title: 'Learning & Scholarships',
      description: 'Academic fellowships, study circles & multilingual learning guides.',
      accent: '#FACC15',
    },
    {
      id: 'healthcare',
      num: '03',
      tag: '03 · AFFIRMING CARE',
      title: 'Health & Wellness',
      description: 'Trusted doctors, mental wellness circles & safe care navigation.',
      accent: '#F472B6',
    },
    {
      id: 'rights',
      num: '04',
      tag: '04 · COMMUNITY & RIGHTS',
      title: 'Understanding Rights',
      description: 'District-level collectives, legal protections, ID & peer aid.',
      accent: '#38BDF8',
    },
    {
      id: 'voices',
      num: '05',
      tag: '05 · VOICES FROM BHARAT',
      title: 'Rural & Urban Stories',
      description: 'Lived trans & queer journeys from villages, towns & cities.',
      accent: '#34D399',
    },
  ],
  bn: [
    {
      id: 'jobs',
      num: '০১',
      tag: '০১ · কাজ ও জীবিকা',
      title: 'সম্মানজনক কাজের সুযোগ',
      description: 'কাজের খোঁজ, হাতের কাজ বা স্কিল শেখা আর পাশে থাকার গাইড।',
      accent: '#FB923C',
    },
    {
      id: 'education',
      num: '০২',
      tag: '০২ · শিক্ষা ও প্রশিক্ষণ',
      title: 'পড়াশোনা ও কাজের খবর',
      description: 'নিজের ভাষায় ও ইংরেজিতে সহজে পড়াশোনা আর শেখার দরজা খুলে দেওয়া।',
      accent: '#FACC15',
    },
    {
      id: 'healthcare',
      num: '০৩',
      tag: '০৩ · স্বাস্থ্য ও সহায়তা',
      title: 'যত্ন ও পাশে থাকা',
      description: 'সম্মান নিয়ে চিকিৎসা আর মন খুলে কথা বলার নিরাপদ সাহায্যের সঙ্গে যুক্ত করা।',
      accent: '#F472B6',
    },
    {
      id: 'rights',
      num: '০৪',
      tag: '০৪ · অধিকার ও সুরক্ষা',
      title: 'আমাদের অধিকার ও কাগজপত্র',
      description: 'জেলার সাহায্য, আইনি সুরক্ষা আর সবার জন্য সবাই মিলে পাশে দাঁড়ানোর উদ্যোগ এবং আরো অনেক।',
      accent: '#38BDF8',
    },
    {
      id: 'voices',
      num: '০৫',
      tag: '০৫ · ভারতের কণ্ঠস্বর',
      title: 'গ্রাম ও শহরের জীবনের গল্প',
      description: 'গ্রাম, মফস্বল ও শহরের ট্রান্স ও কুইয়ার মানুষের পথচলার গল্প।',
      accent: '#34D399',
    },
  ],
};

const LIGHT_TAG_COLORS: Record<CarouselCardData['id'], string> = {
  jobs: '#C2410C',
  education: '#A16207',
  healthcare: '#BE185D',
  rights: '#0369A1',
  voices: '#047857',
};

export function CardCircularIllustration({ id }: { id: CarouselCardData['id'] }) {
  if (id === 'voices') {
    // Exact circular night-sky illustration with open book, village hut & urban building under crescent moon
    return (
      <svg viewBox="0 0 120 120" className="w-full h-full" fill="none" aria-hidden="true">
        <circle cx="60" cy="60" r="56" fill="#0B132B" />
        <circle cx="28" cy="34" r="1.4" fill="#FDE047" />
        <circle cx="92" cy="38" r="1.6" fill="#BAE6FD" />
        <circle cx="42" cy="24" r="1.1" fill="#FFFFFF" />
        <circle cx="80" cy="26" r="1.2" fill="#FDE047" />
        {/* Crescent moon */}
        <path
          d="M68 23 C62 24, 59 31, 63 36 C67 41, 74 40, 77 35 C72 37, 67 34, 67 29 C67 26, 68 24, 68 23 Z"
          fill="#FDE047"
        />
        {/* Rainbow arc behind homes */}
        <path d="M26 68 A34 34 0 0 1 94 68" stroke="#F43F5E" strokeWidth="3" strokeOpacity="0.6" />
        <path d="M32 68 A28 28 0 0 1 88 68" stroke="#38BDF8" strokeWidth="3" strokeOpacity="0.6" />
        {/* Village home (left) */}
        <path d="M28 65 L43 52 L58 65 Z" fill="#FB923C" stroke="#FFFBF4" strokeWidth="1.6" strokeLinejoin="round" />
        <rect x="32" y="65" width="22" height="17" fill="#38BDF8" stroke="#FFFBF4" strokeWidth="1.5" />
        <rect x="39" y="70" width="7" height="12" fill="#1E293B" />
        {/* Urban building (right) */}
        <rect x="63" y="48" width="24" height="34" rx="2" fill="#E11D48" stroke="#FFFBF4" strokeWidth="1.6" />
        <rect x="68" y="54" width="5" height="6" fill="#FEF08A" />
        <rect x="77" y="54" width="5" height="6" fill="#FEF08A" />
        <rect x="68" y="64" width="5" height="6" fill="#FEF08A" />
        <rect x="77" y="64" width="5" height="6" fill="#FEF08A" />
        {/* Open book base */}
        <path
          d="M18 81 C32 76, 48 79, 60 86 C72 79, 88 76, 102 81 L98 96 C85 91, 71 93, 60 99 C49 93, 35 91, 22 96 Z"
          fill="#FAF5EA"
          stroke="#1E1633"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <line x1="60" y1="86" x2="60" y2="99" stroke="#94A3B8" strokeWidth="1.6" />
      </svg>
    );
  }

  if (id === 'rights') {
    return (
      <div className="w-full h-full rounded-full bg-[#FAF5EA] p-1 flex items-center justify-center">
        <QTBharathLogo className="w-full h-full" />
      </div>
    );
  }

  if (id === 'jobs') {
    return (
      <svg viewBox="0 0 120 120" className="w-full h-full" fill="none" aria-hidden="true">
        <circle cx="60" cy="60" r="56" fill="#1E1024" />
        <circle cx="60" cy="60" r="36" fill="#FB923C" fillOpacity="0.16" />
        <rect x="44" y="29" width="32" height="14" rx="5" stroke="#FDE047" strokeWidth="3.5" fill="none" />
        <rect x="26" y="40" width="68" height="46" rx="10" fill="#FB923C" stroke="#FFFBF4" strokeWidth="2.5" />
        <path d="M26 58 H94" stroke="#1E1024" strokeWidth="3" />
        <rect x="52" y="52" width="16" height="12" rx="3" fill="#FDE047" stroke="#1E1024" strokeWidth="2" />
        <circle cx="88" cy="34" r="5" fill="#34D399" />
      </svg>
    );
  }

  if (id === 'education') {
    return (
      <svg viewBox="0 0 120 120" className="w-full h-full" fill="none" aria-hidden="true">
        <circle cx="60" cy="60" r="56" fill="#14132C" />
        <path
          d="M22 44 C36 37, 50 40, 60 48 C70 40, 84 37, 98 44 V84 C84 77, 70 80, 60 88 C50 80, 36 77, 22 84 Z"
          fill="#FEF08A"
          stroke="#FFFBF4"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <line x1="60" y1="48" x2="60" y2="88" stroke="#1E1633" strokeWidth="2.2" />
        <path d="M32 56 H50 M32 65 H50 M70 56 H88 M70 65 H88" stroke="#1E1633" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M60 18 L63.5 27.5 L73 31 L63.5 34.5 L60 44 L56.5 34.5 L47 31 L56.5 27.5 Z" fill="#EC4899" stroke="#FFFBF4" strokeWidth="1.6" />
      </svg>
    );
  }

  // healthcare
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full" fill="none" aria-hidden="true">
      <circle cx="60" cy="60" r="56" fill="#0F1F26" />
      <path
        d="M60 92 C60 92, 24 69, 24 45 C24 32, 34 24, 45 24 C52 24, 57 28, 60 33 C63 28, 68 24, 75 24 C86 24, 96 32, 96 45 C96 69, 60 92, 60 92 Z"
        fill="#EC4899"
        stroke="#FFFBF4"
        strokeWidth="2.5"
      />
      <path d="M55 44 H65 V53 H74 V63 H65 V72 H55 V63 H46 V53 H55 Z" fill="#FFFBF4" />
    </svg>
  );
}

interface EditorialCarouselProps {
  lang: 'en' | 'bn';
  theme?: 'dark' | 'light';
  onSelectCard: (card: CarouselCardData) => void;
}

export function EditorialCarousel({
  lang,
  theme = 'dark',
  onSelectCard,
}: EditorialCarouselProps) {
  const isLight = theme === 'light';
  // Default to index 4 ("05 · VOICES FROM BHARAT" / "Rural & Urban Stories") matching the screenshot
  const [activeIndex, setActiveIndex] = useState(4);
  const [isPaused, setIsPaused] = useState(false);
  const didDragRef = useRef(false);

  const cards = CAROUSEL_CARDS[lang];
  const total = cards.length;

  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused, total]);

  const getOffset = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <div
      className="w-full max-w-[310px] sm:max-w-[350px] mx-auto select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Floating Layered Carousel Stage (Extra Compact Size) */}
      <div className="relative h-[min(144px,21vh)] sm:h-[158px] lg:h-[168px] w-full flex items-center justify-center">
        {cards.map((card, idx) => {
          const offset = getOffset(idx);
          const isCenter = offset === 0;
          const isLeft = offset === -1;
          const isRight = offset === 1;
          const isHidden = Math.abs(offset) > 1;

          const translateX = isCenter ? 0 : isLeft ? -72 : isRight ? 72 : 0;
          const translateY = isCenter ? 0 : 4;
          const scale = isCenter ? 1 : 0.82;
          const rotate = isCenter ? 0 : isLeft ? -6 : isRight ? 6 : 0;
          const opacity = isHidden ? 0 : isCenter ? 1 : isLight ? 0.94 : 0.52;
          const zIndex = isCenter ? 30 : isLeft || isRight ? 20 : 10;

          return (
            <motion.div
              key={card.id}
              initial={false}
              animate={{
                x: translateX,
                y: translateY,
                scale,
                rotate,
                opacity,
                zIndex,
              }}
              whileHover={isCenter ? { scale: 1.02 } : undefined}
              whileTap={isCenter ? { scale: 0.98 } : undefined}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              drag={isCenter ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.22}
              onDragStart={() => {
                didDragRef.current = false;
              }}
              onDrag={(_, info) => {
                if (Math.abs(info.offset.x) > 8) {
                  didDragRef.current = true;
                }
              }}
              onDragEnd={(_, info) => {
                if (info.offset.x < -36) goNext();
                else if (info.offset.x > 36) goPrev();
                window.setTimeout(() => {
                  didDragRef.current = false;
                }, 80);
              }}
              onClick={() => {
                if (didDragRef.current) return;
                if (isCenter) onSelectCard(card);
                else if (isLeft) goPrev();
                else if (isRight) goNext();
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  if (isCenter) onSelectCard(card);
                  else if (isLeft) goPrev();
                  else if (isRight) goNext();
                }
              }}
              role="button"
              tabIndex={isHidden ? -1 : 0}
              aria-label={isCenter ? `${card.title} — Click to view details` : `Select ${card.title}`}
              style={{
                background: isCenter
                  ? 'linear-gradient(135deg, #F43F5E 0%, #FACC15 28%, #34D399 58%, #38BDF8 82%, #A855F7 100%)'
                  : isLight
                    ? '#E2DCD2'
                    : 'rgba(255, 255, 255, 0.14)',
                boxShadow: isCenter
                  ? isLight
                    ? '0 16px 32px -10px rgba(15, 23, 42, 0.2), 0 4px 12px -2px rgba(15, 23, 42, 0.08)'
                    : '0 16px 32px -8px rgba(0, 0, 0, 0.78), 0 0 20px -4px rgba(244, 114, 182, 0.24)'
                  : isLight
                    ? '0 8px 18px -6px rgba(15, 23, 42, 0.14)'
                    : '0 10px 20px -8px rgba(0, 0, 0, 0.6)',
              }}
              className={`absolute w-[154px] sm:w-[172px] lg:w-[184px] h-full rounded-[17px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F472B6] ${
                isLight && !isCenter ? 'p-[1px]' : 'p-[2px]'
              }`}
            >
              <div
                className={`w-full h-full rounded-[15px] px-2.5 py-2 flex flex-col justify-between items-center text-center relative overflow-hidden transition-colors duration-300 ${
                  isLight
                    ? isCenter
                      ? 'bg-[#FFFFFF]'
                      : 'bg-[#FAF8F5]'
                    : 'bg-gradient-to-b from-[#1D1520] via-[#15121B] to-[#11151B]'
                }`}
              >
                {/* Card Header Row */}
                <div className="w-full flex items-center justify-between gap-1">
                  <span
                    className="text-[7px] sm:text-[8px] font-bold tracking-[0.08em] uppercase truncate"
                    style={{ color: isLight ? LIGHT_TAG_COLORS[card.id] : card.accent }}
                  >
                    {card.tag}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                      isLight
                        ? 'bg-[#F1ECE4] border-[#E2DCD2] text-[#0F172A]'
                        : 'bg-white/10 border-white/15 text-[#FAF5EA]/85'
                    }`}
                  >
                    <ArrowUpRight className="w-2.5 h-2.5" />
                  </span>
                </div>

                {/* Centered Glowing Circular Emblem Illustration */}
                <div className="relative flex items-center justify-center">
                  <div
                    aria-hidden="true"
                    className={`absolute -inset-2 rounded-full blur-md ${
                      isLight ? 'opacity-20' : 'opacity-55'
                    }`}
                    style={{
                      background:
                        'radial-gradient(circle, rgba(251,146,60,0.75) 0%, rgba(236,72,153,0.45) 55%, transparent 75%)',
                    }}
                  />
                  <div
                    className={`relative w-[42px] h-[42px] sm:w-[50px] sm:h-[50px] rounded-full border-[1.5px] overflow-hidden bg-[#0B132B] ${
                      isLight
                        ? 'border-[#0F172A]/80 shadow-[0_4px_10px_rgba(15,23,42,0.18)]'
                        : 'border-[#FAF5EA] shadow-[0_4px_14px_rgba(0,0,0,0.45)]'
                    }`}
                  >
                    <CardCircularIllustration id={card.id} />
                  </div>
                </div>

                {/* Card Title & Description */}
                <div className="w-full">
                  <h2
                    className={`font-serif text-[11.5px] sm:text-[13px] font-bold leading-tight ${
                      isLight ? 'text-[#0F172A]' : 'text-[#FAF5EA]'
                    }`}
                  >
                    {card.title}
                  </h2>
                  <p
                    className={`mt-0.5 text-[8px] sm:text-[9px] leading-snug line-clamp-3 ${
                      isLight ? 'text-[#1E293B]' : 'text-[#FAF5EA]/72'
                    }`}
                  >
                    {card.description}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* 5 Pagination Dots with Elongated Emerald Active Pill */}
      <div className="mt-1.5 flex items-center justify-center gap-1.5">
        {cards.map((card, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Show ${card.title}`}
              className="h-1 rounded-full transition-all duration-300 cursor-pointer"
              style={{
                width: active ? '16px' : '5px',
                backgroundColor: active
                  ? isLight
                    ? '#0F766E'
                    : '#22C55E'
                  : isLight
                    ? 'rgba(15, 23, 42, 0.25)'
                    : 'rgba(250, 245, 234, 0.28)',
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

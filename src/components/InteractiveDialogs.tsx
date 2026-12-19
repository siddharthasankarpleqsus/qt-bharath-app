import React, { useEffect, useState } from 'react';
import {
  X,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Volume2,
  Sun,
  Moon,
  Building2,
  UserRound,
  BookOpenCheck,
} from 'lucide-react';
import { QTBharathLogo } from './BrandEmblems';
import { CardCircularIllustration, CarouselCardData } from './EditorialCarousel';

export type ActiveModalType = 'join' | 'explore' | 'login' | 'menu' | 'card' | null;
export type JoinRole = 'cbo' | 'individual' | 'researcher';

interface InteractiveDialogsProps {
  activeModal: ActiveModalType;
  defaultJoinRole?: JoinRole | null;
  selectedCard: CarouselCardData | null;
  onClose: () => void;
  onOpenModal: (modal: ActiveModalType) => void;
  lang: 'en' | 'bn';
  onToggleLang: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  isPlayingAudio: boolean;
  onToggleAudio: () => void;
  onMemberAuthenticated?: () => void;
}

const CARD_INFO_DETAILS: Record<
  'en' | 'bn',
  Record<
    CarouselCardData['id'],
    {
      summary: string;
      highlights: { heading: string; text: string }[];
    }
  >
> = {
  en: {
    jobs: {
      summary:
        'Building dignified livelihood pathways across urban workspaces and grassroots enterprises for trans and queer individuals.',
      highlights: [
        {
          heading: 'Skills & Vocational Training',
          text: 'Practical digital literacy, tailoring, hospitality, and community fellowship opportunities.',
        },
        {
          heading: 'Inclusive Employers',
          text: 'Connecting members with sensitised workplaces committed to safe and equal hiring.',
        },
        {
          heading: 'Peer Mentorship',
          text: 'Resume clinics, interview guidance, and micro-entrepreneurship circles across districts.',
        },
      ],
    },
    education: {
      summary:
        'Opening doors to continuous learning, scholarships, and accessible study support in regional and English languages.',
      highlights: [
        {
          heading: 'Scholarships & Grants',
          text: 'Curated updates on academic fellowships, skill stipends, and open-schooling aid.',
        },
        {
          heading: 'Study & Language Circles',
          text: 'Supportive peer groups for college admissions, competitive exams, and spoken confidence.',
        },
        {
          heading: 'Multilingual Guides',
          text: 'Clear educational pathways designed for learners from villages, towns, and cities.',
        },
      ],
    },
    healthcare: {
      summary:
        'Connecting community members with respectful, gender-affirming medical care and confidential mental wellness support.',
      highlights: [
        {
          heading: 'Affirming Doctors & Clinics',
          text: 'Verified queer- and trans-friendly practitioners for routine and specialised care.',
        },
        {
          heading: 'Mental Wellness Circles',
          text: 'Judgement-free peer listening spaces and trauma-informed counselling referrals.',
        },
        {
          heading: 'Care Navigation',
          text: 'Step-by-step guidance for public health schemes, screenings, and local support.',
        },
      ],
    },
    rights: {
      summary:
        'Strengthening legal literacy, identity documentation support, and local mutual-aid collectives across Bharat.',
      highlights: [
        {
          heading: 'Identity & TG Card Guidance',
          text: 'Clear assistance with Transgender ID cards, name/gender updates, and welfare schemes.',
        },
        {
          heading: 'Know Your Rights',
          text: 'Plain-language awareness on constitutional protections, NALSA rights, and workplace safety.',
        },
        {
          heading: 'District Collectives',
          text: 'Grassroots peer solidarity networks linking rural and urban advocates.',
        },
      ],
    },
    voices: {
      summary:
        'Celebrating lived stories of resilience, art, leadership, and everyday life from rural and urban queer-trans communities.',
      highlights: [
        {
          heading: 'Rural & Small-Town Journeys',
          text: 'Real accounts from villages and mofussil towns often unseen in mainstream spaces.',
        },
        {
          heading: 'Bilingual Storytelling',
          text: 'Audio, written, and visual narratives shared in Bangla, Hindi, and regional voices.',
        },
        {
          heading: 'Shared Memory & Pride',
          text: 'Honouring community elders, youth creators, and local changemakers across India.',
        },
      ],
    },
  },
  bn: {
    jobs: {
      summary:
        'কাজের খোঁজ, হাতের কাজ বা স্কিল শেখা আর পাশে থাকার গাইড—সবই সহজভাবে একসাথে।',
      highlights: [
        {
          heading: 'কাজ ও স্কিল শেখা',
          text: 'ডিজিটাল কাজ, নিজের পায়ে দাঁড়ানোর পথ আর ফেলোশিপের খবর।',
        },
        {
          heading: 'মনের মতো কাজের জায়গা',
          text: 'নিরাপদ আর সম্মান নিয়ে কাজ করার জায়গার খোঁজ।',
        },
        {
          heading: 'পাশে থেকে সাহায্য',
          text: 'সিভি বানানো, ইন্টারভিউয়ের প্রস্তুতি আর ছোট ব্যবসার সাহায্যে একে অপরের পাশে থাকা।',
        },
      ],
    },
    education: {
      summary:
        'নিজের ভাষায় ও ইংরেজিতে সহজে পড়াশোনা আর শেখার দরজা খুলে দেওয়া।',
      highlights: [
        {
          heading: 'বিভিন্ন সাহায্যের খবর',
          text: 'স্কলারশিপ, ফেলোশিপ আর ওপেন স্কুলে পড়ার নিয়মিত খবর।',
        },
        {
          heading: 'পড়ার দল ও পরামর্শ',
          text: 'কলেজে ভর্তি আর স্কিল বাড়ানোর জন্য আপন বন্ধুদের দল।',
        },
        {
          heading: 'সহজ গাইড',
          text: 'গ্রাম, মফস্বল আর শহরের পড়ুয়াদের জন্য সহজ ভাষার গাইড।',
        },
        {
          heading: 'আরো অনেক',
          text: 'নতুন কোর্স, পড়াশোনা চালিয়ে যাওয়ার সহজ টিপস আর শেখার নানা পথ।',
        },
      ],
    },
    healthcare: {
      summary:
        'সম্মান নিয়ে চিকিৎসা আর মন খুলে কথা বলার নিরাপদ সাহায্যের সঙ্গে যুক্ত করা।',
      highlights: [
        {
          heading: 'আপন ডাক্তার ও ক্লিনিক',
          text: 'ট্রান্স ও কুইয়ার বান্ধব ডাক্তার আর ক্লিনিকের ঠিকানা।',
        },
        {
          heading: 'মনের কথা ও সাহায্য',
          text: 'কে কি ভাবল সেই ভয় বা লজ্জা ছাড়া মন খুলে কথা বলার জায়গা আর কাউন্সেলিংয়ের খবর।',
        },
        {
          heading: 'চিকিৎসার সহজ পথ',
          text: 'সরকারি স্বাস্থ্য কার্ড, প্রকল্প আর কাছের সেবার খোঁজে সহজ সাহায্য।',
        },
        {
          heading: 'আরো অনেক',
          text: 'জরুরি হেল্পলাইন, ভালো থাকার পরামর্শ আর নিয়মিত যত্নের খবর।',
        },
      ],
    },
    rights: {
      summary:
        'জেলার সাহায্য, আইনি সুরক্ষা আর সবার জন্য সবাই মিলে পাশে দাঁড়ানোর উদ্যোগ এবং আরো অনেক।',
      highlights: [
        {
          heading: 'পরিচয়পত্র ও টিজি কার্ড',
          text: 'ট্রান্সজেন্ডার আইডি কার্ড, নাম-লিঙ্গ ঠিক করা আর সরকারি সুবিধার ফর্ম পূরণে সহজ সাহায্য।',
        },
        {
          heading: 'অধিকারের সহজ কথা',
          text: 'আইনি সুরক্ষা, নিজের অধিকার আর কাজের জায়গায় নিরাপত্তার সহজ খবর।',
        },
        {
          heading: 'জেলার দল ও পাশে থাকা',
          text: 'জেলার সাহায্য, আইনি সুরক্ষা আর সবার জন্য সবাই মিলে পাশে দাঁড়ানোর উদ্যোগ এবং আরো অনেক।',
        },
      ],
    },
    voices: {
      summary:
        'গ্রাম, মফস্বল ও শহরের ট্রান্স ও কুইয়ার মানুষদের ভালো-মন্দ, কাজ, শিল্প আর প্রতিদিনের সত্যিকারের গল্প।',
      highlights: [
        {
          heading: 'গ্রাম ও মফস্বলের কথা',
          text: 'গ্রাম আর ছোট শহরের মানুষদের না-বলা অভিজ্ঞতা ও প্রতিদিনের জীবনের গল্প।',
        },
        {
          heading: 'নিজের ভাষায় গল্প',
          text: 'বাংলা ও আঞ্চলিক ভাষায় শোনা, লেখা আর ছবির গল্প।',
        },
        {
          heading: 'আমাদের মানুষ, আমাদের গর্ব',
          text: 'আমাদের বড়দের, তরুণদের আর এলাকার মানুষদের এগিয়ে চলার গল্প।',
        },
      ],
    },
  },
};

function ModalSubtleBackdrop({ isLight }: { isLight: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
    >
      {!isLight && (
        <>
          <div
            className="absolute -top-14 -right-14 w-48 h-48 rounded-full blur-2xl opacity-28"
            style={{
              background: 'radial-gradient(circle, #EC4899 0%, transparent 72%)',
            }}
          />
          <div
            className="absolute -bottom-14 -left-14 w-48 h-48 rounded-full blur-2xl opacity-24"
            style={{
              background: 'radial-gradient(circle, #2DD4BF 0%, transparent 72%)',
            }}
          />
        </>
      )}
      <svg
        viewBox="0 0 400 400"
        preserveAspectRatio="xMidYMid slice"
        className={`absolute inset-0 w-full h-full ${isLight ? 'opacity-20' : 'opacity-35'}`}
        fill="none"
      >
        <circle
          cx="340"
          cy="50"
          r="110"
          stroke={isLight ? '#DB2777' : '#F472B6'}
          strokeWidth="0.9"
          strokeOpacity={isLight ? '0.22' : '0.35'}
        />
        <circle
          cx="340"
          cy="50"
          r="155"
          stroke={isLight ? '#D97706' : '#FACC15'}
          strokeWidth="0.7"
          strokeOpacity="0.2"
        />
        <path
          d="M -20 330 C 90 285, 190 365, 310 315 C 360 294, 390 308, 420 296"
          stroke={isLight ? '#0D9488' : '#2DD4BF'}
          strokeWidth="1"
          strokeOpacity={isLight ? '0.24' : '0.32'}
        />
        <circle cx="48" cy="82" r="2" fill={isLight ? '#D97706' : '#FACC15'} fillOpacity="0.55" />
        <circle cx="332" cy="290" r="1.8" fill={isLight ? '#0284C7' : '#38BDF8'} fillOpacity="0.55" />
      </svg>
    </div>
  );
}

export function InteractiveDialogs({
  activeModal,
  defaultJoinRole = null,
  selectedCard,
  onClose,
  onOpenModal,
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  isPlayingAudio,
  onToggleAudio,
  onMemberAuthenticated,
}: InteractiveDialogsProps) {
  const isLight = theme === 'light';
  const [joinRole, setJoinRole] = useState<JoinRole | null>(defaultJoinRole);
  const [joinName, setJoinName] = useState('');
  const [joinLocation, setJoinLocation] = useState<'Rural' | 'Urban'>('Urban');
  const [joinContact, setJoinContact] = useState('');
  const [joinDistrict, setJoinDistrict] = useState('');
  const [joinError, setJoinError] = useState('');
  const [joinSuccess, setJoinSuccess] = useState(false);

  const [loginId, setLoginId] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginSuccess, setLoginSuccess] = useState(false);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeModal) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeModal, onClose]);

  useEffect(() => {
    setJoinError('');
    setLoginError('');
    if (activeModal === 'join') {
      setJoinRole(defaultJoinRole ?? null);
    } else {
      setJoinRole(null);
      setJoinSuccess(false);
    }
  }, [activeModal, defaultJoinRole]);

  if (!activeModal) return null;

  const roleLabels = {
    cbo: {
      enTitle: 'Join us as a CBO',
      enBadge: 'Joining as a CBO',
      enDesc: 'Community-Based Organization or local collective',
      bnTitle: 'সিবিও (CBO) হিসেবে যোগ দাও',
      bnBadge: 'সিবিও (CBO) হিসেবে',
      bnDesc: 'স্থানীয় সংগঠন, দল বা সবার সম্মিলিত উদ্যোগ',
      Icon: Building2,
    },
    individual: {
      enTitle: 'Join us as an Individual',
      enBadge: 'Joining as an Individual',
      enDesc: 'Community member, friend, or supporter',
      bnTitle: 'ব্যক্তিগতভাবে যোগ দাও',
      bnBadge: 'ব্যক্তিগতভাবে',
      bnDesc: 'নিজের জন্য, বন্ধু বা সহযাত্রী হিসেবে',
      Icon: UserRound,
    },
    researcher: {
      enTitle: 'Join us as a Researcher',
      enBadge: 'Joining as a Researcher',
      enDesc: 'Student, academic, or community researcher',
      bnTitle: 'গবেষক হিসেবে যোগ দাও',
      bnBadge: 'গবেষক হিসেবে',
      bnDesc: 'পড়াশোনা, তথ্য সংগ্রহ বা মাঠপর্যায়ের কাজ',
      Icon: BookOpenCheck,
    },
  } as const;

  const handleJoinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!joinName.trim()) {
      if (joinRole === 'cbo') {
        setJoinError(
          lang === 'bn'
            ? 'দয়া করে সংগঠন বা দলের নাম লেখো।'
            : 'Please enter your organization or collective name.'
        );
      } else if (joinRole === 'researcher') {
        setJoinError(
          lang === 'bn'
            ? 'দয়া করে তোমার নাম ও প্রতিষ্ঠানের নাম লেখো।'
            : 'Please enter your full name and affiliation.'
        );
      } else {
        setJoinError(
          lang === 'bn'
            ? 'দয়া করে যে নামে ডাকলে ভালো লাগে তা লেখো।'
            : 'Please enter your preferred name.'
        );
      }
      return;
    }
    if (
      !joinContact.trim() ||
      (!joinContact.includes('@') && joinContact.replace(/\D/g, '').length < 10)
    ) {
      setJoinError(
        lang === 'bn'
          ? 'দয়া করে সঠিক ইমেইল বা ১০ সংখ্যার ফোন নম্বর দাও।'
          : 'Please enter a valid email address or 10-digit phone number.'
      );
      return;
    }
    setJoinError('');
    setJoinSuccess(true);
    onMemberAuthenticated?.();
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginId.trim()) {
      setLoginError(
        lang === 'bn' ? 'দয়া করে ইমেইল বা সদস্য আইডি দাও।' : 'Please enter your email or member ID.'
      );
      return;
    }
    if (loginPass.trim().length < 6) {
      setLoginError(
        lang === 'bn'
          ? 'দয়া করে কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড লেখো।'
          : 'Please enter your password (at least 6 characters).'
      );
      return;
    }
    setLoginError('');
    setLoginSuccess(true);
    onMemberAuthenticated?.();
  };

  const shellClass = isLight
    ? 'bg-[#FFFFFF] border-[#E2DCD2] text-[#0F172A]'
    : 'bg-[#1C0A15] border-[#F472B6]/30 text-[#FAF2E1]';
  const mutedTextClass = isLight ? 'text-[#1E293B]' : 'text-[#FAF2E1]/82';
  const subtleTextClass = isLight ? 'text-[#334155]' : 'text-[#FAF2E1]/78';
  const labelTextClass = isLight ? 'text-[#0F172A]' : 'text-[#FAF2E1]/92';
  const inputClass = isLight
    ? 'bg-[#FAF8F5] border-[#E2DCD2] text-[#0F172A] placeholder:text-[#64748B]'
    : 'bg-[#090408] border-[#FAF2E1]/20 text-[#FAF2E1] placeholder:text-[#FAF2E1]/45';
  const cardSurfaceClass = isLight
    ? 'bg-[#FAF8F5] border-[#E2DCD2]'
    : 'bg-[#120710]/90 border-[#F472B6]/22';
  const closeBtnClass = isLight
    ? 'text-[#1E293B] hover:text-[#0F172A] hover:bg-[#0F172A]/8'
    : 'text-[#FAF2E1]/80 hover:text-white hover:bg-white/12';
  const secondaryBtnClass = isLight
    ? 'bg-[#FAF8F5] border-[#CBD5E1] text-[#0F172A] hover:bg-[#EFECE4]'
    : 'bg-[#2B1424] border-[#FAF2E1]/45 text-[#FFFFFF] hover:bg-[#3B1C31] hover:border-[#FAF2E1]/65';

  if (activeModal === 'menu') {
    return (
      <div
        className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-[2px]"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <div
          className={`relative overflow-hidden w-full max-w-xs h-full border-l shadow-2xl p-6 flex flex-col justify-between ${shellClass}`}
          onClick={(e) => e.stopPropagation()}
        >
          <ModalSubtleBackdrop isLight={isLight} />
          <div className="relative z-10">
            <div
              className={`flex items-center justify-between pb-5 border-b ${
                isLight ? 'border-[#E2DCD2]' : 'border-[#FAF2E1]/12'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <QTBharathLogo className="w-10 h-10 shrink-0" />
                <span className="font-serif text-sm font-bold tracking-wider">
                  QT-BHARATH
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${closeBtnClass}`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="mt-6 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => onOpenModal('join')}
                className="w-full text-left px-4 py-3 rounded-xl bg-gradient-to-r from-[#E11D48] to-[#DB2777] text-white font-semibold text-sm flex items-center justify-between hover:opacity-95 transition-opacity cursor-pointer"
              >
                <span>{lang === 'bn' ? 'নিজের জায়গা তৈরি করো' : 'Make Your Space'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('explore')}
                className="w-full text-left px-4 py-3 rounded-xl bg-[#0F3F3C] border border-[#2DD4BF]/35 text-[#FAF2E1] font-semibold text-sm flex items-center justify-between hover:bg-[#134E4A] transition-colors cursor-pointer"
              >
                <span>{lang === 'bn' ? 'অতিথি হিসেবে দেখো' : 'Continue As Guest'}</span>
                <ArrowRight className="w-4 h-4 text-[#5EEAD4]" />
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('login')}
                className={`w-full text-left px-4 py-3 rounded-xl border font-medium text-sm flex items-center justify-between transition-colors cursor-pointer ${
                  isLight
                    ? 'bg-[#FAF8F5] border-[#E2DCD2] text-[#0F172A] hover:bg-[#EFECE4]'
                    : 'bg-[#291020] border-[#FAF2E1]/12 text-[#FAF2E1] hover:bg-[#36152A]'
                }`}
              >
                <span>{lang === 'bn' ? 'লগ ইন' : 'Log In'}</span>
                <ArrowRight className="w-4 h-4 opacity-60" />
              </button>

              <div
                className={`my-2 border-t ${
                  isLight ? 'border-[#1D1224]/12' : 'border-[#FAF2E1]/12'
                }`}
              />

              <button
                type="button"
                onClick={() => {
                  onToggleAudio();
                  onClose();
                }}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2.5 transition-colors cursor-pointer ${
                  isLight ? 'hover:bg-[#1D1224]/5' : 'hover:bg-white/5'
                }`}
              >
                <Volume2 className="w-4 h-4 text-[#DB2777]" />
                <span>
                  {isPlayingAudio
                    ? lang === 'bn'
                      ? 'শোনা থামাও'
                      : 'Pause Audio Intro'
                    : lang === 'bn'
                      ? 'আমাদের নিয়ে শুনুন'
                      : 'Play It To Know Us'}
                </span>
              </button>
              <button
                type="button"
                onClick={onToggleLang}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium flex items-center justify-between transition-colors cursor-pointer ${
                  isLight ? 'hover:bg-[#1D1224]/5' : 'hover:bg-white/5'
                }`}
              >
                <span>English / বাংলা</span>
                <span className={`text-xs font-semibold ${isLight ? 'text-[#0F766E]' : 'text-[#5EEAD4]'}`}>
                  {lang === 'en' ? 'English' : 'বাংলা'}
                </span>
              </button>
              <button
                type="button"
                onClick={onToggleTheme}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium flex items-center justify-between transition-colors cursor-pointer ${
                  isLight ? 'hover:bg-[#1D1224]/5' : 'hover:bg-white/5'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  {isLight ? (
                    <Moon className="w-4 h-4 text-[#6D28D9]" />
                  ) : (
                    <Sun className="w-4 h-4 text-[#FACC15]" />
                  )}
                  <span>{lang === 'bn' ? 'থিম বদলাও' : 'Theme Mode'}</span>
                </span>
                <span className={`text-xs font-semibold ${isLight ? 'text-[#BE185D]' : 'text-[#FACC15]'}`}>
                  {isLight ? 'Light' : 'Dark'}
                </span>
              </button>
            </nav>
          </div>

          <p
            className={`relative z-10 text-[11px] leading-relaxed border-t pt-4 ${
              isLight ? 'text-[#5C4461] border-[#1D1224]/12' : 'text-[#FAF2E1]/65 border-[#FAF2E1]/12'
            }`}
          >
            {lang === 'bn'
              ? '© প্লেকসাস ইন্ডিয়া ফাউন্ডেশন • গ্রাম ও শহরের ট্রান্স-কুইয়ার মানুষদের পাশে'
              : '© Pleqsus India Foundation • Supporting Grassroots & Urban Trans-Queer Communities'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`w-full max-w-md max-h-[88dvh] overflow-y-auto rounded-3xl border shadow-[0_24px_60px_-10px_rgba(0,0,0,0.75)] p-6 sm:p-7 relative ${shellClass}`}
        onClick={(e) => e.stopPropagation()}
      >
        <ModalSubtleBackdrop isLight={isLight} />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className={`absolute top-4 right-4 z-20 w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${closeBtnClass}`}
        >
          <X className="w-5 h-5" />
        </button>

        {activeModal === 'join' && (
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4 pr-8">
              <QTBharathLogo className="w-12 h-12 shrink-0" />
              <div className="min-w-0">
                <p
                  className={`text-[10.5px] font-bold tracking-[0.14em] uppercase ${
                    isLight ? 'text-[#BE185D]' : 'text-[#F9A8D4]/90'
                  }`}
                >
                  QT-BHARATH
                </p>
                <h2 className="font-serif text-xl sm:text-2xl font-bold leading-tight mt-0.5">
                  {lang === 'bn'
                    ? joinRole === null
                      ? 'কীভাবে যুক্ত হতে চাও?'
                      : 'আমাদের সাথে যুক্ত হও'
                    : joinRole === null
                      ? 'How Would You Like to Join?'
                      : 'Make Your Space'}
                </h2>
              </div>
            </div>

            {joinSuccess ? (
              <div className="py-5 text-center space-y-3">
                <CheckCircle2 className="w-11 h-11 text-[#EC4899] mx-auto" />
                <h3 className="font-serif text-lg font-bold">
                  {lang === 'bn'
                    ? `QT-BHARATH-এ স্বাগতম, ${joinName}`
                    : `Welcome to QT-Bharath, ${joinName}`}
                </h3>
                <p className={`text-sm leading-relaxed ${mutedTextClass}`}>
                  {lang === 'bn'
                    ? 'আমাদের কাছে তথ্য পৌঁছেছে। প্লেকসাস ইন্ডিয়া ফাউন্ডেশন থেকে একজন বন্ধু খুব শিগগিরি যোগাযোগ করবেন।'
                    : `Your request (${joinRole ? roleLabels[joinRole].enBadge.toLowerCase() : 'member'}) has been recorded. Our coordinator from Pleqsus India Foundation will connect with you shortly.`}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setJoinSuccess(false);
                    setJoinRole(null);
                    setJoinName('');
                    setJoinContact('');
                    setJoinDistrict('');
                    onClose();
                  }}
                  className="mt-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#E11D48] to-[#DB2777] text-white text-sm font-semibold hover:opacity-95 transition-opacity cursor-pointer"
                >
                  {lang === 'bn' ? 'ঠিক আছে' : 'Done'}
                </button>
              </div>
            ) : joinRole === null ? (
              <div className="space-y-3.5">
                <p className={`text-sm leading-relaxed ${mutedTextClass}`}>
                  {lang === 'bn'
                    ? 'নিজের জায়গা তৈরি করতে নিচে থেকে তোমার উপযুক্ত পথটি বেছে নাও।'
                    : 'Choose the option that best describes you to create your community space.'}
                </p>

                <div className="space-y-2.5 pt-1">
                  {(['cbo', 'individual', 'researcher'] as const).map((roleKey) => {
                    const item = roleLabels[roleKey];
                    const RoleIcon = item.Icon;
                    return (
                      <button
                        key={roleKey}
                        type="button"
                        onClick={() => {
                          setJoinRole(roleKey);
                          setJoinError('');
                        }}
                        className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between gap-3 transition-all cursor-pointer group ${
                          isLight
                            ? 'bg-[#FAF8F5] border-[#E2DCD2] hover:border-[#DB2777] hover:bg-[#FFF8FB]'
                            : 'bg-[#120710]/90 border-[#F472B6]/22 hover:border-[#F472B6]/70 hover:bg-[#230E1D]'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                              isLight
                                ? 'bg-[#FDF2F8] text-[#BE185D] border border-[#FBCFE8]'
                                : 'bg-[#DB2777]/18 text-[#F9A8D4] border border-[#F472B6]/25'
                            }`}
                          >
                            <RoleIcon className="w-5 h-5" />
                          </span>
                          <div className="min-w-0">
                            <span className="block font-serif text-sm sm:text-[15px] font-bold leading-snug">
                              {lang === 'bn' ? item.bnTitle : item.enTitle}
                            </span>
                            <span className={`block text-xs mt-0.5 leading-snug ${subtleTextClass}`}>
                              {lang === 'bn' ? item.bnDesc : item.enDesc}
                            </span>
                          </div>
                        </div>
                        <ArrowRight
                          className={`w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 ${
                            isLight ? 'text-[#BE185D]' : 'text-[#F472B6]'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                <div className="pt-1 flex justify-end">
                  <button
                    type="button"
                    onClick={onClose}
                    className={`px-5 py-2 rounded-full border font-serif text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${secondaryBtnClass}`}
                  >
                    {lang === 'bn' ? 'বন্ধ করো' : 'Close'}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleJoinSubmit} className="space-y-4">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={() => {
                      setJoinRole(null);
                      setJoinError('');
                    }}
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      isLight
                        ? 'text-[#1E293B] hover:text-[#BE185D]'
                        : 'text-[#FAF2E1]/80 hover:text-white'
                    }`}
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>{lang === 'bn' ? 'ফিরে যাও' : 'Change role'}</span>
                  </button>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${
                      isLight
                        ? 'bg-[#FDF2F8] border-[#FBCFE8] text-[#BE185D]'
                        : 'bg-[#DB2777]/20 border-[#F472B6]/35 text-[#F9A8D4]'
                    }`}
                  >
                    {lang === 'bn' ? roleLabels[joinRole].bnBadge : roleLabels[joinRole].enBadge}
                  </span>
                </div>

                <p className={`text-sm leading-relaxed ${mutedTextClass}`}>
                  {lang === 'bn'
                    ? 'গ্রাম ও শহরের আমাদের সবার সাথে জুড়ে থাকতে, হাত ধরতে আর এগিয়ে চলতে নিজের জায়গা বানাও।'
                    : 'Create your community space to connect, collaborate, and grow across rural and urban India.'}
                </p>

                <div>
                  <label className={`block text-xs font-semibold mb-1.5 ${labelTextClass}`}>
                    {joinRole === 'cbo'
                      ? lang === 'bn'
                        ? 'সংগঠন বা দলের নাম'
                        : 'Organization / Collective Name'
                      : joinRole === 'researcher'
                        ? lang === 'bn'
                          ? 'তোমার নাম ও প্রতিষ্ঠানের নাম'
                          : 'Full Name & Affiliation'
                        : lang === 'bn'
                          ? 'যে নামে ডাকলে ভালো লাগে'
                          : 'Preferred Name'}
                  </label>
                  <input
                    type="text"
                    value={joinName}
                    onChange={(e) => setJoinName(e.target.value)}
                    placeholder={
                      joinRole === 'cbo'
                        ? lang === 'bn'
                          ? 'এখানে সংগঠন বা দলের নাম লেখো'
                          : 'Enter your CBO or collective name'
                        : joinRole === 'researcher'
                          ? lang === 'bn'
                            ? 'যেমন: তোমার নাম, কলেজ বা প্রতিষ্ঠান'
                            : 'e.g. Name & University / Organization'
                          : lang === 'bn'
                            ? 'এখানে তোমার নাম লেখো'
                            : 'Enter your name'
                    }
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-[#DB2777] ${inputClass}`}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className={`block text-xs font-semibold mb-1.5 ${labelTextClass}`}>
                      {lang === 'bn' ? 'কোন এলাকা থেকে?' : 'Community Region'}
                    </label>
                    <div
                      className={`grid grid-cols-2 gap-1.5 p-1 rounded-xl border ${
                        isLight ? 'bg-[#FAF8F5] border-[#E2DCD2]' : 'bg-[#090408] border-[#FAF2E1]/20'
                      }`}
                    >
                      {(['Urban', 'Rural'] as const).map((region) => (
                        <button
                          key={region}
                          type="button"
                          onClick={() => setJoinLocation(region)}
                          className={`py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                            joinLocation === region
                              ? 'bg-gradient-to-r from-[#DB2777] to-[#BE185D] text-white shadow-xs'
                              : isLight
                                ? 'text-[#1E293B] hover:text-[#0F172A]'
                                : 'text-[#FAF2E1]/75 hover:text-white'
                          }`}
                        >
                          {lang === 'bn' ? (region === 'Urban' ? 'শহর' : 'গ্রাম') : region}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className={`block text-xs font-semibold mb-1.5 ${labelTextClass}`}>
                      {lang === 'bn' ? 'জেলা বা শহর' : 'District / City'}
                    </label>
                    <input
                      type="text"
                      value={joinDistrict}
                      onChange={(e) => setJoinDistrict(e.target.value)}
                      placeholder={lang === 'bn' ? 'যেমন: কলকাতা বা বাঁকুড়া' : 'e.g. Kolkata'}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-[#DB2777] ${inputClass}`}
                    />
                  </div>
                </div>

                <div>
                  <label className={`block text-xs font-semibold mb-1.5 ${labelTextClass}`}>
                    {lang === 'bn' ? 'ফোন নম্বর বা ইমেইল' : 'Email or Phone Number'}
                  </label>
                  <input
                    type="text"
                    value={joinContact}
                    onChange={(e) => setJoinContact(e.target.value)}
                    placeholder={
                      lang === 'bn' ? '১০ সংখ্যার ফোন নম্বর বা ইমেইল' : 'name@example.org or 10-digit number'
                    }
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-[#DB2777] ${inputClass}`}
                  />
                </div>

                {joinError && (
                  <p className="text-xs font-semibold text-[#F472B6]" role="alert">
                    {joinError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-gradient-to-r from-[#E11D48] to-[#DB2777] hover:opacity-95 text-white font-serif text-base font-semibold shadow-sm transition-opacity cursor-pointer"
                >
                  {lang === 'bn' ? 'নিজের জায়গা বানাও' : 'Make Your Space'}
                </button>
              </form>
            )}
          </div>
        )}

        {activeModal === 'explore' && (
          <div className="relative z-10 space-y-4">
            <div className="flex items-center gap-3 pr-8">
              <QTBharathLogo className="w-12 h-12 shrink-0" />
              <div className="min-w-0">
                <p
                  className={`text-[10.5px] font-bold tracking-[0.14em] uppercase ${
                    isLight ? 'text-[#0F766E]' : 'text-[#5EEAD4]/85'
                  }`}
                >
                  {lang === 'bn' ? 'অতিথি হিসেবে দেখা' : 'Continue As Guest'}
                </p>
                <h2 className="font-serif text-xl sm:text-2xl font-bold leading-tight mt-0.5">
                  {lang === 'bn' ? 'ঘুরে দেখো QT-BHARATH' : 'Explore QT-BHARATH'}
                </h2>
              </div>
            </div>

            <p className={`text-sm leading-relaxed ${mutedTextClass}`}>
              {lang === 'bn'
                ? 'প্লেকসাস ইন্ডিয়া ফাউন্ডেশনের উদ্যোগ — গ্রাম ও শহরের ট্রান্স ও কুইয়ার মানুষদের পাশে।'
                : 'An initiative by Pleqsus India Foundation supporting trans and queer communities across rural and urban India.'}
            </p>

            <div className="space-y-2.5 pt-1">
              <div className={`p-3.5 rounded-2xl border ${cardSurfaceClass}`}>
                <h3 className="font-serif text-sm font-bold">
                  {lang === 'bn' ? 'জুড়ে থাকা' : 'Connect'}
                </h3>
                <p className={`text-xs mt-0.5 leading-relaxed ${subtleTextClass}`}>
                  {lang === 'bn'
                    ? 'কাছের বন্ধুদের দল, নিরাপদ জায়গা আর গ্রাম-শহরের মানুষদের একসাথে জুড়ে থাকা।'
                    : 'Peer circles, regional chapters, and safe community networks linking grassroots collectives and urban spaces.'}
                </p>
              </div>
              <div className={`p-3.5 rounded-2xl border ${cardSurfaceClass}`}>
                <h3 className="font-serif text-sm font-bold">
                  {lang === 'bn' ? 'হাত ধরা' : 'Collaborate'}
                </h3>
                <p className={`text-xs mt-0.5 leading-relaxed ${subtleTextClass}`}>
                  {lang === 'bn'
                    ? 'কাজের খোঁজ, পড়াশোনা, আপন ডাক্তার, কাগজপত্র আর দরকারি সাহায্যের খবর।'
                    : 'Jobs, education, healthcare navigation, and essential support initiatives.'}
                </p>
              </div>
              <div className={`p-3.5 rounded-2xl border ${cardSurfaceClass}`}>
                <h3 className="font-serif text-sm font-bold">
                  {lang === 'bn' ? 'এগিয়ে চলা' : 'Grow'}
                </h3>
                <p className={`text-xs mt-0.5 leading-relaxed ${subtleTextClass}`}>
                  {lang === 'bn'
                    ? 'আসল জীবনের গল্প, নতুন কাজ বা উদ্যোগ আর নিজের ভাষায় সহজ গাইড।'
                    : 'Real-life stories, inspiring initiatives, and multilingual community pathways.'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenModal('join')}
                className="flex-1 py-2.5 px-4 rounded-full bg-gradient-to-r from-[#E11D48] to-[#DB2777] hover:opacity-95 text-white font-serif text-sm font-semibold transition-opacity cursor-pointer"
              >
                {lang === 'bn' ? 'নিজের জায়গা বানাও' : 'Make Your Space'}
              </button>
              <button
                type="button"
                onClick={onClose}
                className={`px-5 py-2.5 rounded-full border font-serif text-sm font-semibold transition-colors cursor-pointer ${secondaryBtnClass}`}
              >
                {lang === 'bn' ? 'বন্ধ করো' : 'Close'}
              </button>
            </div>
          </div>
        )}

        {activeModal === 'login' && (
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4 pr-8">
              <QTBharathLogo className="w-12 h-12 shrink-0" />
              <div className="min-w-0">
                <p
                  className={`text-[10.5px] font-bold tracking-[0.14em] uppercase ${
                    isLight ? 'text-[#BE185D]' : 'text-[#F9A8D4]/90'
                  }`}
                >
                  {lang === 'bn' ? 'সদস্য প্রবেশ' : 'Member Access'}
                </p>
                <h2 className="font-serif text-xl sm:text-2xl font-bold leading-tight mt-0.5">
                  {lang === 'bn' ? 'লগ ইন' : 'Log In'}
                </h2>
              </div>
            </div>

            {loginSuccess ? (
              <div className="py-5 text-center space-y-3">
                <CheckCircle2 className="w-11 h-11 text-[#EC4899] mx-auto" />
                <h3 className="font-serif text-lg font-bold">
                  {lang === 'bn' ? 'লগ ইন হয়েছে' : 'Signed In'}
                </h3>
                <p className={`text-sm ${mutedTextClass}`}>
                  {lang === 'bn'
                    ? 'QT-BHARATH-এ আবার স্বাগতম। আমাদের জায়গা এখন তৈরি।'
                    : 'Welcome back to QT-Bharath. Your community space is ready.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setLoginSuccess(false);
                    setLoginId('');
                    setLoginPass('');
                    onClose();
                  }}
                  className="mt-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#E11D48] to-[#DB2777] text-white text-sm font-semibold hover:opacity-95 transition-opacity cursor-pointer"
                >
                  {lang === 'bn' ? 'এগিয়ে চলো' : 'Continue'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label className={`block text-xs font-semibold mb-1.5 ${labelTextClass}`}>
                    {lang === 'bn' ? 'ইমেইল বা সদস্য আইডি' : 'Email or Member ID'}
                  </label>
                  <input
                    type="text"
                    value={loginId}
                    onChange={(e) => setLoginId(e.target.value)}
                    placeholder="member@qtbharath.org"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-[#DB2777] ${inputClass}`}
                  />
                </div>
                <div>
                  <label className={`block text-xs font-semibold mb-1.5 ${labelTextClass}`}>
                    {lang === 'bn' ? 'পাসওয়ার্ড' : 'Password'}
                  </label>
                  <input
                    type="password"
                    value={loginPass}
                    onChange={(e) => setLoginPass(e.target.value)}
                    placeholder={lang === 'bn' ? 'পাসওয়ার্ড লেখো' : 'Enter your password'}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-[#DB2777] ${inputClass}`}
                  />
                </div>

                {loginError && (
                  <p className="text-xs font-semibold text-[#F472B6]" role="alert">
                    {loginError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-gradient-to-r from-[#E11D48] to-[#DB2777] hover:opacity-95 text-white font-serif text-base font-semibold transition-opacity cursor-pointer"
                >
                  {lang === 'bn' ? 'লগ ইন' : 'Log In'}
                </button>
              </form>
            )}
          </div>
        )}

        {activeModal === 'card' && selectedCard && (
          <div className="relative z-10 space-y-4">
            <div className="flex items-center gap-3.5 pr-7">
              <div
                className={`w-12 h-12 rounded-full border-2 overflow-hidden shrink-0 bg-[#0B132B] shadow-md ${
                  isLight ? 'border-[#0F172A]' : 'border-[#FAF5EA]'
                }`}
              >
                <CardCircularIllustration id={selectedCard.id} />
              </div>
              <div className="min-w-0">
                <p
                  className={`text-[11px] font-bold tracking-wider uppercase ${
                    isLight ? 'brightness-75 contrast-125' : ''
                  }`}
                  style={{ color: selectedCard.accent }}
                >
                  {selectedCard.tag}
                </p>
                <h2 className="font-serif text-xl sm:text-2xl font-bold leading-tight">
                  {selectedCard.title}
                </h2>
              </div>
            </div>

            <p className={`text-sm leading-relaxed ${mutedTextClass}`}>
              {CARD_INFO_DETAILS[lang][selectedCard.id].summary}
            </p>

            <div className="space-y-2.5 pt-1">
              {CARD_INFO_DETAILS[lang][selectedCard.id].highlights.map((item) => (
                <div
                  key={item.heading}
                  className={`p-3 rounded-2xl border ${
                    isLight
                      ? 'bg-[#FAF8F5] border-[#E2DCD2]'
                      : 'bg-[#110812]/80 border-white/10'
                  }`}
                >
                  <h3 className="font-serif text-sm font-bold">
                    {item.heading}
                  </h3>
                  <p className={`text-xs mt-0.5 leading-relaxed ${subtleTextClass}`}>
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => onOpenModal('join')}
                className="flex-1 min-w-[120px] py-2.5 px-3.5 rounded-full bg-gradient-to-r from-[#E11D48] to-[#DB2777] hover:opacity-95 text-white font-semibold text-xs sm:text-sm transition-opacity cursor-pointer whitespace-nowrap"
              >
                {lang === 'bn' ? 'নিজের জায়গা গড়ো' : 'Make Your Space'}
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('explore')}
                className="py-2.5 px-3.5 rounded-full bg-[#0F3F3C] border border-[#2DD4BF]/35 text-[#FAF2E1] font-semibold text-xs sm:text-sm hover:bg-[#134E4A] transition-colors cursor-pointer whitespace-nowrap"
              >
                {lang === 'bn' ? 'সব দেখো' : 'Explore All'}
              </button>
              <button
                type="button"
                onClick={onClose}
                className={`py-2.5 px-3.5 rounded-full border font-semibold text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap ${secondaryBtnClass}`}
              >
                {lang === 'bn' ? 'বন্ধ করো' : 'Close'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

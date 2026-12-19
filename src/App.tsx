/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, ArrowRight, X, Pause } from 'lucide-react';
import { QTBharathLogo } from './components/BrandEmblems';
import { PosterBackdrop } from './components/PosterBackdrop';
import { TopBrandBar } from './components/TopBrandBar';
import {
  EditorialCarousel,
  CarouselCardData,
  CAROUSEL_CARDS,
} from './components/EditorialCarousel';
import {
  InteractiveDialogs,
  ActiveModalType,
  JoinRole,
} from './components/InteractiveDialogs';
import { ExploreScreen } from './components/ExploreScreen';
import { StoriesFlowScreen } from './components/StoriesFlowScreen';
import {
  startIntroAudio,
  stopIntroAudio,
  RECORDING_SCRIPTS,
  AudioMode,
  ActiveSpeaker,
} from './utils/audioIntro';

const PAGE_COPY = {
  en: {
    brandTitle: 'QT-BHARATH',
    brandTagline: 'QUEER & TRANS INDIA • CONNECT • COLLABORATE • GROW',
    brandInitiative: 'AN INITIATIVE BY PLEQSUS INDIA FOUNDATION',
    headline1: 'Your Community.',
    headline2: 'Your Possibilities.',
    headline3: 'Your Space.',
    joinLead: 'Click here to Join Us',
    joinSub: 'Make Your Space',
    exploreLead: 'Click here to Explore',
    exploreSub: 'Continue As Guest',
    alreadyMember: 'Already a member?',
    logIn: 'Log in',
    audioPrompt: 'Get To Know Us — Listen To Us',
  },
  bn: {
    brandTitle: 'QT-BHARATH',
    brandTagline: 'কুইয়ার ও ট্রান্স ইন্ডিয়া • জুড়ে থাকা • হাত ধরা • এগিয়ে চলা',
    brandInitiative: 'প্লেকসাস ইন্ডিয়া ফাউন্ডেশনের উদ্যোগ',
    headline1: 'আমাদের সমাজ।',
    headline2: 'আমাদের স্বপ্ন।',
    headline3: 'আমাদের জায়গা।',
    joinLead: 'ক্লিক করুন — যোগ দিন',
    joinSub: 'নিজের জায়গা তৈরি করো',
    exploreLead: 'ক্লিক করুন — ঘুরে দেখুন',
    exploreSub: 'অতিথি হিসেবে দেখো',
    alreadyMember: 'আগে থেকেই সদস্য?',
    logIn: 'লগ ইন',
    audioPrompt: 'আমাদের কথা জানুন — আমাদের নিয়ে শুনুন',
  },
} as const;

const EQUALIZER_COLORS = ['#FB923C', '#F43F5E', '#A855F7', '#38BDF8'];

function TapHandCue({
  isActiveCue,
  isLight,
  onClick,
}: {
  isActiveCue: boolean;
  isLight: boolean;
  onClick: () => void;
}) {
  const strokeColor = isLight ? '#0F172A' : '#FAF5EA';
  const fillTint = isLight ? 'rgba(15, 23, 42, 0.06)' : 'rgba(250, 245, 234, 0.12)';
  const pinkAccent = isLight ? '#BE185D' : '#F472B6';
  const skyAccent = isLight ? '#0284C7' : '#38BDF8';

  return (
    <button
      type="button"
      onClick={onClick}
      tabIndex={-1}
      aria-hidden="true"
      className={`shrink-0 w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center cursor-pointer transition-all duration-300 select-none ${
        isActiveCue ? 'opacity-95' : 'opacity-40 scale-95'
      }`}
    >
      <span
        className={`inline-flex items-center justify-center -rotate-[18deg] ${
          isActiveCue ? 'animate-audio-hand-tap' : ''
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          className="w-6 h-6 sm:w-[26px] sm:h-[26px] overflow-visible"
          fill="none"
        >
          {/* Subtle dual-accent fingertip tap ripple */}
          {isActiveCue && (
            <circle
              cx="10.9"
              cy="4.8"
              r="3.4"
              stroke={skyAccent}
              strokeWidth="1.25"
              className="animate-audio-tap-ring"
            />
          )}
          <circle
            cx="10.9"
            cy="4.8"
            r="1.3"
            fill={pinkAccent}
            fillOpacity={isActiveCue ? 0.55 : 0.25}
          />
          {/* Minimal editorial pointing hand */}
          <path
            d="M9.5 14.5V5.2A1.4 1.4 0 0 1 12.3 5.2V10.4A1.35 1.35 0 0 1 15 10.4V11.3A1.3 1.3 0 0 1 17.6 11.3V12.3A1.25 1.25 0 0 1 20.1 12.3V15.6C20.1 18.6 17.8 20.8 14.6 20.8H11.5C9.7 20.8 8.3 19.8 7.4 18.3L5.3 14.8A1.36 1.36 0 0 1 7.5 13.2L9.5 14.5Z"
            fill={fillTint}
            stroke={strokeColor}
            strokeWidth="1.55"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </button>
  );
}

export default function App() {
  const [lang, setLang] = useState<'en' | 'bn'>('en');
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('qtbharath_theme');
      if (saved === 'light' || saved === 'dark') return saved;
    }
    return 'dark';
  });
  const [activeModal, setActiveModal] = useState<ActiveModalType>(null);
  const [defaultJoinRole, setDefaultJoinRole] = useState<JoinRole | null>(null);
  const [isMemberUnlocked, setIsMemberUnlocked] = useState(false);
  const [screenMode, setScreenMode] = useState<'home' | 'explore' | 'stories'>('home');
  const [selectedCard, setSelectedCard] = useState<CarouselCardData | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [hasInteractedAudio, setHasInteractedAudio] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [audioMode, setAudioMode] = useState<AudioMode>('dual');
  const [activeSpeaker, setActiveSpeaker] = useState<ActiveSpeaker>(null);

  const t = PAGE_COPY[lang];
  const isLight = theme === 'light';
  const activeSelectedCard = selectedCard
    ? (CAROUSEL_CARDS[lang].find((c) => c.id === selectedCard.id) ?? selectedCard)
    : null;

  const openJoinModal = useCallback((role: JoinRole | null = null) => {
    setDefaultJoinRole(role);
    setActiveModal('join');
  }, []);

  const handleSelectCategoryById = useCallback(
    (id: CarouselCardData['id']) => {
      const match = CAROUSEL_CARDS[lang].find((c) => c.id === id) ?? CAROUSEL_CARDS[lang][0];
      setSelectedCard(match);
      setActiveModal('card');
    },
    [lang]
  );

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      try {
        window.localStorage.setItem('qtbharath_theme', next);
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  const playAudioMode = useCallback((mode: AudioMode) => {
    setHasInteractedAudio(true);
    setAudioMode(mode);
    setShowTranscript(true);
    setIsPlayingAudio(true);
    startIntroAudio(
      mode,
      () => {
        setIsPlayingAudio(false);
        setActiveSpeaker(null);
      },
      (speaker) => {
        setActiveSpeaker(speaker);
      }
    );
  }, []);

  const handleToggleAudio = useCallback(() => {
    setHasInteractedAudio(true);
    if (isPlayingAudio) {
      stopIntroAudio();
      setIsPlayingAudio(false);
      setActiveSpeaker(null);
    } else {
      playAudioMode(audioMode);
    }
  }, [isPlayingAudio, audioMode, playAudioMode]);

  const handleCloseTranscript = useCallback(() => {
    stopIntroAudio();
    setIsPlayingAudio(false);
    setActiveSpeaker(null);
    setShowTranscript(false);
  }, []);

  const handleTogglePageLang = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'bn' : 'en'));
  }, []);

  useEffect(() => {
    return () => stopIntroAudio();
  }, []);

  return (
    <>
      {screenMode === 'stories' ? (
        <StoriesFlowScreen
          lang={lang}
          onToggleLang={handleTogglePageLang}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          isPlayingAudio={isPlayingAudio}
          onToggleAudio={handleToggleAudio}
          isMemberUnlocked={isMemberUnlocked}
          onBackToExplore={() => setScreenMode('explore')}
          onBackHome={() => setScreenMode('home')}
          onOpenJoin={() => openJoinModal(null)}
          onOpenMenu={() => setActiveModal('menu')}
        />
      ) : screenMode === 'explore' ? (
        <ExploreScreen
          lang={lang}
          onToggleLang={handleTogglePageLang}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          isPlayingAudio={isPlayingAudio}
          onToggleAudio={handleToggleAudio}
          onBackHome={() => setScreenMode('home')}
          onOpenStories={() => setScreenMode('stories')}
          onOpenJoin={(role) => openJoinModal(role ?? null)}
          onOpenMenu={() => setActiveModal('menu')}
          onSelectCategoryCard={handleSelectCategoryById}
        />
      ) : (
        <div
          className={`viewport-lock w-full overflow-hidden flex flex-col justify-between relative transition-colors duration-300 ${
            isLight ? 'bg-[#F7F4EF] text-[#0F172A]' : 'bg-[#160710] text-[#FAF5EA]'
          }`}
        >
          {/* Burgundy-Crimson-to-Teal (Dark) or Crisp Warm Ivory (Light) Backdrop */}
          <PosterBackdrop theme={theme} />

          {/* Shared Unified Top Strip (QT-BHARATH Octopus Logo + Theme + English/বাংলা + Menu) */}
          <TopBrandBar
            lang={lang}
            onToggleLang={handleTogglePageLang}
            theme={theme}
            onToggleTheme={handleToggleTheme}
            onLogoClick={() => setScreenMode('home')}
            onOpenMenu={() => setActiveModal('menu')}
          />

          {/* Centered Main Stage (Non-Scrolling) */}
      <main
        id="top"
        className="relative z-10 flex-1 min-h-0 w-full max-w-3xl mx-auto px-3.5 sm:px-6 pt-1 pb-4 sm:pb-5 flex flex-col items-center justify-evenly text-center"
      >
        {/* Hero Row: Animated QT-BHARATH Octopus Emblem Left + 3-Line Headline Right */}
        <div className="w-full flex flex-col items-center">
          <div className="w-full max-w-[360px] sm:max-w-[500px] flex items-center justify-center gap-3 sm:gap-5">
            <motion.div
              animate={{ y: [-3, 3, -3], rotate: [-1.5, 1.5, -1.5], scale: [1, 1.03, 1] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              className="shrink-0"
            >
              <QTBharathLogo className="w-[82px] h-[82px] sm:w-[102px] sm:h-[102px]" />
            </motion.div>

            <h1
              className="font-serif font-bold tracking-tight leading-[1.12] text-left"
              style={{ fontSize: 'clamp(1.02rem, 2.35vh, 1.65rem)' }}
            >
              <span className={`block whitespace-nowrap ${isLight ? 'text-[#0F172A]' : 'text-[#FAF5EA]'}`}>
                {t.headline1}
              </span>
              <span className={`block whitespace-nowrap mt-0.5 ${isLight ? 'text-[#BE185D]' : 'text-[#F472B6]'}`}>
                {t.headline2}
              </span>
              <span className={`block whitespace-nowrap mt-0.5 ${isLight ? 'text-[#0F766E]' : 'text-[#2DD4BF]'}`}>
                {t.headline3}
              </span>
            </h1>
          </div>

          {/* Prominent Hero Brand Title directly beneath the Octopus Emblem */}
          <div className="mt-1.5 sm:mt-2 flex items-center justify-center gap-2.5 sm:gap-3">
            <span
              aria-hidden="true"
              className={`inline-block w-5 sm:w-6 h-2 rounded-full shadow-sm shrink-0 ${
                isLight ? 'border border-[#0F172A]/12' : ''
              }`}
              style={{
                background:
                  'linear-gradient(90deg, #5BCEFA 0%, #F5A9B8 32%, #FFFFFF 50%, #F5A9B8 68%, #5BCEFA 100%)',
              }}
            />
            <div
              className={`font-serif font-extrabold tracking-[0.12em] leading-none ${
                isLight
                  ? 'text-[#0F172A]'
                  : 'text-[#FFFFFF] drop-shadow-[0_2px_14px_rgba(244,114,182,0.35)]'
              }`}
              style={{ fontSize: 'clamp(1.45rem, 3.5vh, 2.35rem)' }}
            >
              {t.brandTitle}
            </div>
            <span
              aria-hidden="true"
              className={`inline-block w-5 sm:w-6 h-2 rounded-full shadow-sm shrink-0 ${
                isLight ? 'border border-[#0F172A]/12' : ''
              }`}
              style={{
                background:
                  'linear-gradient(90deg, #F43F5E 0%, #FB923C 25%, #FACC15 50%, #34D399 75%, #8B5CF6 100%)',
              }}
            />
          </div>

          <p
            className={`mt-1 text-[7.5px] sm:text-[9px] font-bold tracking-[0.13em] uppercase ${
              isLight ? 'text-[#9D174D]' : 'text-[#F9A8D4]/90'
            }`}
          >
            {t.brandTagline}
          </p>
          <p
            className={`mt-0.5 text-[7px] sm:text-[8px] font-semibold tracking-[0.15em] uppercase ${
              isLight ? 'text-[#1E293B]' : 'text-[#FAF5EA]/65'
            }`}
          >
            {t.brandInitiative}
          </p>
        </div>

        {/* Compact 5-Card Layered Rainbow-Bordered Floating Carousel */}
        <EditorialCarousel
          lang={lang}
          theme={theme}
          onSelectCard={(card) => {
            setSelectedCard(card);
            setActiveModal('card');
          }}
        />

        {/* Compact White Glowing Audio Introduction Pill + Subtle Animated Tap Cue */}
        <div className="w-full flex items-center justify-center gap-1.5 sm:gap-2 px-1">
          <span aria-hidden="true" className="hidden sm:block sm:w-8 shrink-0" />
          <motion.button
            type="button"
            onClick={handleToggleAudio}
            aria-pressed={isPlayingAudio}
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.96 }}
            className={`relative w-fit min-w-0 max-w-[calc(100%-36px)] sm:max-w-[375px] rounded-full px-2 py-1 flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F472B6] ${
              isLight
                ? 'bg-[#FFFFFF] border border-[#E2DCD2] shadow-[0_8px_20px_-6px_rgba(15,23,42,0.16),0_2px_6px_rgba(190,24,93,0.12)]'
                : 'bg-[#FFFBF7] shadow-[0_0_22px_rgba(236,72,153,0.48),0_8px_18px_-4px_rgba(0,0,0,0.6)]'
            }`}
          >
            <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gradient-to-br from-[#F43F5E] to-[#DB2777] text-white flex items-center justify-center shrink-0 shadow-sm">
              {isPlayingAudio ? (
                <Pause className="w-3 h-3 fill-current" />
              ) : (
                <Volume2 className="w-3.5 h-3.5" />
              )}
            </span>

            <span className="text-[10.5px] sm:text-[11.5px] font-bold text-[#0F172A] truncate">
              {t.audioPrompt}
            </span>

            <span className="flex items-end gap-[2px] h-3.5 pr-1 shrink-0" aria-hidden="true">
              {[0.55, 0.95, 0.65, 0.85].map((h, idx) => (
                <motion.span
                  key={idx}
                  className="w-[2.5px] rounded-full origin-bottom"
                  style={{
                    height: `${Math.round(h * 100)}%`,
                    backgroundColor: EQUALIZER_COLORS[idx],
                  }}
                  animate={
                    isPlayingAudio
                      ? { scaleY: [0.3, 1.25, 0.45, 1.0, 0.3] }
                      : { scaleY: [0.6, 1.0, 0.6] }
                  }
                  transition={{
                    duration: isPlayingAudio ? 0.7 : 2.1,
                    delay: idx * 0.12,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              ))}
            </span>
          </motion.button>

          <TapHandCue
            isActiveCue={!hasInteractedAudio && !isPlayingAudio}
            isLight={isLight}
            onClick={handleToggleAudio}
          />
        </div>

        {/* Two Animated Side-by-Side Gradient Pill Action Buttons */}
        <div className="w-full max-w-[400px] sm:max-w-[440px] grid grid-cols-2 gap-2.5 sm:gap-3.5">
          {/* Animated Click here to Join Us */}
          <motion.button
            type="button"
            onClick={() => openJoinModal(null)}
            animate={{ y: [-1.5, 1.5, -1.5] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.04, y: -3 }}
            whileTap={{ scale: 0.95 }}
            className={`relative overflow-hidden rounded-full bg-gradient-to-r from-[#E11D48] via-[#DB2777] to-[#BE185D] px-3.5 sm:px-4 py-2 flex items-center justify-between gap-2 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F472B6] ${
              isLight
                ? 'shadow-[0_10px_22px_-6px_rgba(190,24,93,0.42)]'
                : 'shadow-[0_12px_26px_-4px_rgba(219,39,119,0.62),0_8px_18px_-4px_rgba(0,0,0,0.75)]'
            }`}
          >
            {/* Shimmer Sweep */}
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent -skew-x-12"
              animate={{ x: ['-150%', '320%'] }}
              transition={{ duration: 3.2, repeat: Infinity, repeatDelay: 2.0, ease: 'easeInOut' }}
            />
            <span className="relative z-10 min-w-0">
              <span className="block text-[10.5px] sm:text-xs font-bold text-white leading-tight truncate">
                {t.joinLead}
              </span>
              <span className="block text-[9px] sm:text-[10px] text-white/90 leading-tight mt-0.5 truncate">
                {t.joinSub}
              </span>
            </span>
            <motion.span
              animate={{ x: [0, 2.5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white/20 flex items-center justify-center text-white shrink-0"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </motion.span>
          </motion.button>

          {/* Animated Click here to Explore */}
          <motion.button
            type="button"
            onClick={() => setScreenMode('explore')}
            animate={{ y: [1.5, -1.5, 1.5] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.04, y: -3 }}
            whileTap={{ scale: 0.95 }}
            className={`relative overflow-hidden rounded-full bg-gradient-to-r px-3.5 sm:px-4 py-2 flex items-center justify-between gap-2 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF] ${
              isLight
                ? 'from-[#0F766E] to-[#0369A1] border border-[#0F766E]/25 shadow-[0_10px_22px_-6px_rgba(15,118,110,0.42)]'
                : 'from-[#115E59] to-[#0F766E] border border-[#2DD4BF]/40 shadow-[0_12px_26px_-4px_rgba(13,148,136,0.48),0_8px_18px_-4px_rgba(0,0,0,0.75)]'
            }`}
          >
            {/* Shimmer Sweep */}
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
              animate={{ x: ['-150%', '320%'] }}
              transition={{ duration: 3.2, delay: 1.5, repeat: Infinity, repeatDelay: 2.0, ease: 'easeInOut' }}
            />
            <span className="relative z-10 min-w-0">
              <span className="block text-[10.5px] sm:text-xs font-bold text-white leading-tight truncate">
                {t.exploreLead}
              </span>
              <span className="block text-[9px] sm:text-[10px] text-white/90 leading-tight mt-0.5 truncate">
                {t.exploreSub}
              </span>
            </span>
            <motion.span
              animate={{ x: [0, 2.5, 0] }}
              transition={{ duration: 1.8, delay: 0.9, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white/15 flex items-center justify-center text-white shrink-0"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </motion.span>
          </motion.button>
        </div>

        {/* Already a member? Log in Row */}
        <div className="flex items-center justify-center gap-2.5">
          <span
            className={`text-[11px] sm:text-xs font-semibold ${
              isLight ? 'text-[#1E293B]' : 'text-[#FAF5EA]/75'
            }`}
          >
            {t.alreadyMember}
          </span>
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => setActiveModal('login')}
            className={`px-4 py-1 rounded-full bg-gradient-to-r from-[#EC4899] to-[#DB2777] text-white text-[11px] sm:text-xs font-bold cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F472B6] ${
              isLight
                ? 'shadow-[0_6px_14px_-3px_rgba(190,24,93,0.38)]'
                : 'shadow-[0_8px_18px_-2px_rgba(236,72,153,0.48)]'
            }`}
          >
            {t.logIn}
          </motion.button>
        </div>
        </main>
        </div>
      )}

      {/* Floating Non-Scrolling Dual-Voice Bilingual Audio Transcript Popover */}
      <AnimatePresence>
        {showTranscript && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className={`fixed ${
              screenMode !== 'home' ? 'bottom-16' : 'bottom-3'
            } left-1/2 -translate-x-1/2 w-[calc(100%-24px)] max-w-lg max-h-[58dvh] overflow-y-auto z-40 rounded-3xl backdrop-blur-md border p-4 text-left ${
              isLight
                ? 'bg-[#FFFFFF]/98 border-[#E2DCD2] text-[#0F172A] shadow-[0_20px_45px_-8px_rgba(15,23,42,0.18)]'
                : 'bg-[#1C0A15]/96 border-[#F472B6]/40 text-[#FAF5EA] shadow-[0_22px_50px_-8px_rgba(0,0,0,0.85)]'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-2.5 flex-wrap">
              <div
                className={`flex items-center gap-2 text-xs font-bold ${
                  isLight ? 'text-[#BE185D]' : 'text-[#FACC15]'
                }`}
              >
                <Volume2 className="w-4 h-4 shrink-0" />
                <span>
                  {activeSpeaker
                    ? activeSpeaker.gender === 'female'
                      ? `মেয়ে কণ্ঠ (Female) • ${RECORDING_SCRIPTS[activeSpeaker.lang].label}`
                      : `ছেলে কণ্ঠ (Male) • ${RECORDING_SCRIPTS[activeSpeaker.lang].label}`
                    : 'বাংলা + English (Dual Voice)'}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <div
                  className={`flex items-center gap-1 p-0.5 rounded-full border ${
                    isLight
                      ? 'bg-[#FAF8F5] border-[#E2DCD2]'
                      : 'bg-[#11050C] border-white/15'
                  }`}
                >
                  {(
                    [
                      { code: 'dual', label: 'বাংলা + EN' },
                      { code: 'bn', label: 'বাংলা' },
                      { code: 'en', label: 'English' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => playAudioMode(opt.code)}
                      className={`px-2 py-0.5 rounded-full text-[10.5px] font-bold transition-colors cursor-pointer ${
                        audioMode === opt.code
                          ? 'bg-[#DB2777] text-white'
                          : isLight
                            ? 'text-[#1E293B] hover:text-[#0F172A]'
                            : 'text-[#FAF5EA]/75 hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handleCloseTranscript}
                  aria-label="Close transcript"
                  className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                    isLight
                      ? 'text-[#1E293B] hover:text-[#0F172A] hover:bg-[#0F172A]/8'
                      : 'text-[#FAF5EA]/75 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-2.5 text-[11.5px] sm:text-xs leading-relaxed">
              {(audioMode === 'dual' || audioMode === 'bn') && (
                <div
                  className={`rounded-2xl p-2.5 border transition-colors ${
                    activeSpeaker?.lang === 'bn'
                      ? isLight
                        ? 'bg-[#FFF7FA] border-[#DB2777]'
                        : 'bg-[#DB2777]/15 border-[#F472B6]/45'
                      : isLight
                        ? 'bg-[#FAF8F5] border-[#E2DCD2]'
                        : 'bg-white/5 border-white/10'
                  }`}
                >
                  <p
                    className={`text-[10px] font-bold mb-1 ${
                      isLight ? 'text-[#BE185D]' : 'text-[#F9A8D4]'
                    }`}
                  >
                    মেয়ে কণ্ঠ • বাংলা
                  </p>
                  <div className="space-y-0.5">
                    {RECORDING_SCRIPTS.bn.lines.map((line, idx) => {
                      const isLineActive =
                        activeSpeaker?.lang === 'bn' && activeSpeaker.lineIndex === idx;
                      return (
                        <p
                          key={idx}
                          className={`rounded-md px-1.5 py-0.5 transition-colors ${
                            isLineActive
                              ? isLight
                                ? 'bg-[#FCE7F3] text-[#0F172A] font-semibold'
                                : 'bg-[#F472B6]/20 text-white font-semibold'
                              : isLight
                                ? 'text-[#1E293B]'
                                : 'text-[#FAF5EA]/88'
                          }`}
                        >
                          {line}
                        </p>
                      );
                    })}
                  </div>
                </div>
              )}

              {(audioMode === 'dual' || audioMode === 'en') && (
                <div
                  className={`rounded-2xl p-2.5 border transition-colors ${
                    activeSpeaker?.lang === 'en'
                      ? isLight
                        ? 'bg-[#F2FBF9] border-[#0F766E]'
                        : 'bg-[#0F766E]/25 border-[#2DD4BF]/45'
                      : isLight
                        ? 'bg-[#FAF8F5] border-[#E2DCD2]'
                        : 'bg-white/5 border-white/10'
                  }`}
                >
                  <p
                    className={`text-[10px] font-bold mb-1 ${
                      isLight ? 'text-[#0F766E]' : 'text-[#5EEAD4]'
                    }`}
                  >
                    Male Voice • English
                  </p>
                  <div className="space-y-0.5">
                    {RECORDING_SCRIPTS.en.lines.map((line, idx) => {
                      const isLineActive =
                        activeSpeaker?.lang === 'en' && activeSpeaker.lineIndex === idx;
                      return (
                        <p
                          key={idx}
                          className={`rounded-md px-1.5 py-0.5 transition-colors ${
                            isLineActive
                              ? isLight
                                ? 'bg-[#CCFBF1] text-[#0F172A] font-semibold'
                                : 'bg-[#2DD4BF]/20 text-white font-semibold'
                              : isLight
                                ? 'text-[#1E293B]'
                                : 'text-[#FAF5EA]/88'
                          }`}
                        >
                          {line}
                        </p>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Modals & Navigation Drawer */}
      <InteractiveDialogs
        activeModal={activeModal}
        defaultJoinRole={defaultJoinRole}
        selectedCard={activeSelectedCard}
        onClose={() => {
          setActiveModal(null);
          setDefaultJoinRole(null);
        }}
        onOpenModal={(modal) => {
          if (modal === 'explore') {
            setActiveModal(null);
            setScreenMode('explore');
          } else if (modal === 'join') {
            openJoinModal(null);
          } else {
            setActiveModal(modal);
          }
        }}
        lang={lang}
        onToggleLang={handleTogglePageLang}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        isPlayingAudio={isPlayingAudio}
        onToggleAudio={handleToggleAudio}
        onMemberAuthenticated={() => setIsMemberUnlocked(true)}
      />
    </>
  );
}

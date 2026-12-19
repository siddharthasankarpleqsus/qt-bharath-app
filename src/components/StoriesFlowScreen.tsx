import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Lock,
  Home,
  Compass,
  MessageSquare,
  User,
  Pause,
  Play,
} from 'lucide-react';
import { PosterBackdrop } from './PosterBackdrop';
import { TopBrandBar } from './TopBrandBar';
import {
  STORY_THEMES,
  COLLECTIVES_LIST,
  StoryThemeId,
  CollectiveId,
  getThemeFilteredStory,
} from '../data/storiesData';
import {
  ThemeCircleArt,
  CollectiveLogoMark,
  StoryIllustrationBanner,
} from './StoriesArtwork';

interface StoriesFlowScreenProps {
  lang: 'en' | 'bn';
  onToggleLang: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  isPlayingAudio: boolean;
  onToggleAudio: () => void;
  isMemberUnlocked?: boolean;
  onBackToExplore: () => void;
  onBackHome: () => void;
  onOpenJoin: () => void;
  onOpenMenu: () => void;
}

const RAINBOW_FRAME =
  'linear-gradient(135deg, #F43F5E 0%, #FB923C 24%, #FACC15 48%, #34D399 74%, #38BDF8 88%, #A855F7 100%)';

export function StoriesFlowScreen({
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  isPlayingAudio,
  onToggleAudio,
  isMemberUnlocked = false,
  onBackToExplore,
  onBackHome,
  onOpenJoin,
  onOpenMenu,
}: StoriesFlowScreenProps) {
  const isLight = theme === 'light';
  const [selectedThemeId, setSelectedThemeId] = useState<StoryThemeId | null>(null);
  const [selectedCollectiveId, setSelectedCollectiveId] = useState<CollectiveId | null>(null);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);

  const isCollectivesCarouselView = Boolean(selectedThemeId && !selectedCollectiveId);

  const selectedTheme = selectedThemeId
    ? (STORY_THEMES.find((t) => t.id === selectedThemeId) ?? STORY_THEMES[0])
    : null;

  const selectedCollective = selectedCollectiveId
    ? (COLLECTIVES_LIST.find((c) => c.id === selectedCollectiveId) ?? COLLECTIVES_LIST[0])
    : null;

  const navBarClass = isLight
    ? 'bg-[#FFFFFF]/95 border-[#E2DCD2] text-[#0F172A]'
    : 'bg-[#160710]/94 border-[#F472B6]/22 text-[#FAF5EA]';

  const handleBackStep = () => {
    if (selectedCollectiveId) {
      setSelectedCollectiveId(null);
    } else if (selectedThemeId) {
      setSelectedThemeId(null);
    } else {
      onBackToExplore();
    }
  };

  const handleSwitchCollective = (delta: number) => {
    if (!selectedCollectiveId) return;
    const idx = COLLECTIVES_LIST.findIndex((c) => c.id === selectedCollectiveId);
    const nextIdx = (idx + delta + COLLECTIVES_LIST.length) % COLLECTIVES_LIST.length;
    setSelectedCollectiveId(COLLECTIVES_LIST[nextIdx].id);
  };

  return (
    <div
      className={`viewport-lock w-full flex flex-col relative overflow-hidden transition-colors duration-300 ${
        isLight ? 'bg-[#F7F4EF] text-[#0F172A]' : 'bg-[#160710] text-[#FAF5EA]'
      }`}
    >
      <PosterBackdrop theme={theme} />

      {/* Consistent QT-BHARATH Logo & Bangla/English Toggle at Top */}
      <TopBrandBar
        lang={lang}
        onToggleLang={onToggleLang}
        theme={theme}
        onToggleTheme={onToggleTheme}
        onLogoClick={onBackHome}
        onOpenMenu={onOpenMenu}
      />

      {/* Main Stage: Full-Height Locked Carousel for NGO/CBO List, Scrollable for Themes & Story Reader */}
      <div
        className={`relative z-10 flex-1 min-h-0 px-3.5 sm:px-6 ${
          isCollectivesCarouselView
            ? 'overflow-hidden flex flex-col pt-2 pb-1'
            : 'overflow-y-auto py-2 sm:py-4'
        }`}
      >
        <div
          className={`max-w-3xl w-full mx-auto ${
            isCollectivesCarouselView
              ? 'h-full flex flex-col gap-2.5 sm:gap-3'
              : 'space-y-3.5 sm:space-y-4 pb-4'
          }`}
        >
          {/* Top Section Header + Contextual Back Button */}
          <div className="shrink-0 flex items-end justify-between gap-2">
            <div className="min-w-0">
              <p
                className={`text-[9px] sm:text-[10.5px] font-bold tracking-[0.14em] uppercase ${
                  isLight ? 'text-[#9D174D]' : 'text-[#F9A8D4]'
                }`}
              >
                {selectedCollective && selectedTheme
                  ? lang === 'bn'
                    ? `${selectedTheme.numBn} · ${selectedTheme.titleBn}`
                    : `${selectedTheme.numEn} · ${selectedTheme.titleEn}`
                  : selectedTheme
                    ? lang === 'bn'
                      ? 'দলের গল্প বেছে নাও'
                      : 'GRASSROOTS COLLECTIVES'
                    : lang === 'bn'
                      ? 'ভারতের কণ্ঠস্বর'
                      : 'VOICES FROM BHARAT'}
              </p>
              <h1 className="font-serif text-[20px] sm:text-[28px] font-extrabold leading-tight tracking-tight mt-0.5">
                {selectedCollective
                  ? lang === 'bn'
                    ? selectedCollective.nameBn
                    : selectedCollective.nameEn
                  : selectedTheme
                    ? lang === 'bn'
                      ? `${selectedTheme.numBn}. ${selectedTheme.titleBn}`
                      : `${Number(selectedTheme.numEn)}. ${selectedTheme.titleEn}`
                    : lang === 'bn'
                      ? 'আমাদের জীবনের গল্প'
                      : 'Our Stories.'}
              </h1>
            </div>

            <button
              type="button"
              onClick={handleBackStep}
              className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold cursor-pointer transition-colors ${
                isLight
                  ? 'bg-[#FFFFFF] border-[#E2DCD2] text-[#0F172A] hover:bg-[#FAF8F5] shadow-xs'
                  : 'bg-[#1D0B18]/90 border-[#F472B6]/30 text-[#FAF5EA] hover:bg-[#2B1225]'
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>
                {selectedCollective
                  ? lang === 'bn'
                    ? 'তালিকায় ফেরো'
                    : 'All Collectives'
                  : selectedTheme
                    ? lang === 'bn'
                      ? 'সব বিষয়'
                      : 'All Themes'
                    : lang === 'bn'
                      ? 'ফিরে যাও'
                      : 'Back'}
              </span>
            </button>
          </div>

          {/* LEVEL 1: Vertical Floating Stack of 5 Story Theme Boxes */}
          {!selectedTheme && (
            <div className="space-y-3.5 sm:space-y-4 py-1">
              {STORY_THEMES.map((item, idx) => {
                const num = lang === 'bn' ? item.numBn : `${idx + 1}.`;
                const title = lang === 'bn' ? item.titleBn : item.titleEn;
                const lines = lang === 'bn' ? item.linesBn : item.linesEn;

                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setIsCarouselPaused(false);
                      setSelectedThemeId(item.id);
                    }}
                    animate={{ y: idx % 2 === 0 ? [-7, 7, -7] : [7, -7, 7] }}
                    transition={{
                      duration: 2.8 + idx * 0.25,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: idx * 0.18,
                    }}
                    whileHover={{ scale: 1.01, y: -4 }}
                    whileTap={{ scale: 0.99 }}
                    style={{ background: RAINBOW_FRAME }}
                    className={`w-full p-[1.5px] rounded-[22px] text-left cursor-pointer transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F472B6] ${
                      isLight
                        ? 'shadow-[0_12px_26px_-10px_rgba(15,23,42,0.14)]'
                        : 'shadow-[0_14px_30px_-8px_rgba(0,0,0,0.75)]'
                    }`}
                  >
                    <div
                      className={`w-full rounded-[20.5px] p-3.5 sm:p-4 flex items-center gap-3.5 sm:gap-5 ${
                        isLight
                          ? 'bg-gradient-to-br from-[#FFFFFF] via-[#FAF8F5] to-[#F5EFF7] text-[#0F172A]'
                          : 'bg-gradient-to-r from-[#220B1B] via-[#170A15] to-[#10131C] text-[#FAF5EA]'
                      }`}
                    >
                      {/* Circular Medallion Artwork ("ekta gol icon er modhhe") */}
                      <div
                        className={`w-[74px] h-[74px] sm:w-[92px] sm:h-[92px] rounded-full shrink-0 border-2 overflow-hidden shadow-md ${
                          isLight ? 'border-[#0F172A]/75' : 'border-[#FAF5EA]/85'
                        }`}
                      >
                        <ThemeCircleArt themeId={item.id} />
                      </div>

                      {/* Right Side: Theme Heading + 3-4 Soulful Lines + Click Here Pill */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h2 className="font-serif text-base sm:text-xl font-extrabold leading-snug">
                            <span style={{ color: isLight ? '#BE185D' : item.accentHex }}>
                              {num}{' '}
                            </span>
                            <span>{title}</span>
                          </h2>
                        </div>

                        <div
                          className={`mt-1.5 space-y-1 text-[11.5px] sm:text-[13px] leading-relaxed ${
                            isLight ? 'text-[#1E293B]' : 'text-[#FAF5EA]/85'
                          }`}
                        >
                          {lines.map((line, lineIdx) => (
                            <p key={lineIdx}>{line}</p>
                          ))}
                        </div>

                        <div className="mt-2.5 flex justify-end">
                          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-[#E11D48] to-[#DB2777] text-white text-[11px] sm:text-xs font-bold shadow-xs">
                            <span>{lang === 'bn' ? 'এখানে ক্লিক করো' : 'Click here'}</span>
                            <ArrowRight className="w-3 h-3" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          )}

          {/* LEVEL 2: Full-Page Vertical Top-to-Bottom Carousel of All 7 Collectives */}
          {selectedTheme && !selectedCollective && (
            <div className="flex-1 min-h-0 flex flex-col gap-2.5">
              {/* Compact Theme Summary + Pause/Play Control */}
              <div
                className={`shrink-0 rounded-2xl border px-3 py-2.5 sm:px-4 sm:py-3 flex items-center justify-between gap-3 ${
                  isLight
                    ? 'bg-[#FFFFFF]/95 border-[#E2DCD2] text-[#0F172A]'
                    : 'bg-[#1B0A16]/90 border-[#F472B6]/25 text-[#FAF5EA]'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 border border-[#F472B6]/40">
                    <ThemeCircleArt themeId={selectedTheme.id} />
                  </div>
                  <p
                    className={`text-[11px] sm:text-xs leading-snug line-clamp-2 ${
                      isLight ? 'text-[#1E293B]' : 'text-[#FAF5EA]/85'
                    }`}
                  >
                    {(lang === 'bn' ? selectedTheme.linesBn : selectedTheme.linesEn)[0]}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsCarouselPaused((prev) => !prev)}
                  aria-pressed={isCarouselPaused}
                  className={`shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-[10.5px] font-bold cursor-pointer transition-colors ${
                    isLight
                      ? 'bg-[#FAF8F5] border-[#E2DCD2] text-[#0F172A] hover:bg-[#EFECE4]'
                      : 'bg-[#291021] border-[#F472B6]/30 text-[#FAF5EA] hover:bg-[#38162D]'
                  }`}
                >
                  {isCarouselPaused ? (
                    <>
                      <Play className="w-3 h-3 fill-current" />
                      <span>{lang === 'bn' ? 'চালাও' : 'Play'}</span>
                    </>
                  ) : (
                    <>
                      <Pause className="w-3 h-3 fill-current" />
                      <span>{lang === 'bn' ? 'থামাও' : 'Pause'}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Full-Page Vertical Descending Carousel Stage */}
              <div
                data-paused={isCarouselPaused ? 'true' : 'false'}
                className="vertical-carousel-wrap relative flex-1 min-h-0 overflow-hidden"
              >
                {/* Soft Top & Bottom Editorial Fade Masks */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 right-0 h-7 z-20"
                  style={{
                    background: isLight
                      ? 'linear-gradient(to bottom, #F7F4EF 0%, rgba(247,244,239,0) 100%)'
                      : 'linear-gradient(to bottom, #160710 0%, rgba(22,7,16,0) 100%)',
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-0 right-0 h-8 z-20"
                  style={{
                    background: isLight
                      ? 'linear-gradient(to top, #F7F4EF 0%, rgba(247,244,239,0) 100%)'
                      : 'linear-gradient(to top, #160710 0%, rgba(22,7,16,0) 100%)',
                  }}
                />

                <div className="animate-vertical-carousel">
                  {/* Primary Loop Track + Duplicate Seamless Loop Track */}
                  {([false, true] as const).map((isDuplicate) => (
                      <div
                        key={isDuplicate ? 'dup' : 'primary'}
                        aria-hidden={isDuplicate || undefined}
                        className="space-y-3 sm:space-y-3.5 pb-3 sm:pb-3.5"
                      >
                        {COLLECTIVES_LIST.map((collective) => (
                          <button
                            key={`${isDuplicate ? 'd' : 'p'}-${collective.id}`}
                            type="button"
                            tabIndex={isDuplicate ? -1 : 0}
                            onClick={() => setSelectedCollectiveId(collective.id)}
                            style={{ background: RAINBOW_FRAME }}
                            className={`w-full p-[1.5px] rounded-[18px] text-left cursor-pointer transition-transform duration-200 hover:scale-[1.01] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F472B6] ${
                              isLight
                                ? 'shadow-[0_10px_22px_-8px_rgba(15,23,42,0.14)]'
                                : 'shadow-[0_12px_26px_-8px_rgba(0,0,0,0.72)]'
                            }`}
                          >
                            <div
                              className={`w-full rounded-[16.5px] px-3.5 py-3 sm:px-4 sm:py-3.5 flex items-center justify-between gap-2.5 ${
                                isLight
                                  ? 'bg-[#FFFFFF] hover:bg-[#FAF8F5] text-[#0F172A]'
                                  : 'bg-[#170914] hover:bg-[#230E1E] text-[#FAF5EA]'
                              }`}
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <span className="w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-full overflow-hidden">
                                  <CollectiveLogoMark collectiveId={collective.id} />
                                </span>
                                <div className="min-w-0">
                                  <h2 className="font-serif text-base sm:text-lg font-extrabold leading-tight truncate">
                                    {lang === 'bn' ? collective.nameBn : collective.nameEn}
                                  </h2>
                                  <p
                                    className={`text-[11px] sm:text-xs mt-0.5 flex items-center gap-1.5 flex-wrap ${
                                      isLight ? 'text-[#334155]' : 'text-[#FAF5EA]/75'
                                    }`}
                                  >
                                    <span
                                      className={`inline-flex items-center gap-1 font-bold ${
                                        isLight ? 'text-[#0F766E]' : 'text-[#5EEAD4]'
                                      }`}
                                    >
                                      <MapPin className="w-3 h-3 shrink-0" />
                                      {lang === 'bn' ? collective.districtBn : collective.districtEn}
                                    </span>
                                    <span aria-hidden="true">·</span>
                                    <span className="truncate">
                                      {lang === 'bn' ? collective.taglineBn : collective.taglineEn}
                                    </span>
                                  </p>
                                </div>
                              </div>

                              <span className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 rounded-full bg-gradient-to-r from-[#E11D48] to-[#DB2777] text-white text-[10.5px] sm:text-xs font-bold shrink-0 whitespace-nowrap">
                                <span>{lang === 'bn' ? 'ক্লিক করো' : 'Click here'}</span>
                                <ArrowRight className="w-3 h-3" />
                              </span>
                            </div>
                          </button>
                        ))}
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}

          {/* LEVEL 3: 10-Line Grassroots Story View with District Name, Illustration & Blurred Second Half */}
          {selectedTheme && selectedCollective && (() => {
            const story = getThemeFilteredStory(selectedTheme.id, selectedCollective.id, lang);
            const firstHalf = story.lines.slice(0, 5);
            const secondHalf = story.lines.slice(5);

            return (
              <div
                style={{ background: RAINBOW_FRAME }}
                className="p-[1.5px] rounded-[24px] shadow-[0_18px_40px_-10px_rgba(0,0,0,0.45)]"
              >
                <article
                  className={`rounded-[22.5px] p-4 sm:p-6 space-y-4 ${
                    isLight
                      ? 'bg-[#FFFFFF] text-[#0F172A]'
                      : 'bg-gradient-to-b from-[#1E0B1A] via-[#150913] to-[#0F131A] text-[#FAF5EA]'
                  }`}
                >
                  {/* Artistic Illustration Picture Header */}
                  <StoryIllustrationBanner
                    collectiveId={selectedCollective.id}
                    themeId={selectedTheme.id}
                  />

                  {/* District & Theme Metadata + Story Headline */}
                  <div className="space-y-1.5">
                    <div
                      className={`flex items-center gap-2 text-xs font-bold flex-wrap ${
                        isLight ? 'text-[#0F766E]' : 'text-[#5EEAD4]'
                      }`}
                    >
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {lang === 'bn'
                          ? `${selectedCollective.districtBn} জেলা`
                          : `${selectedCollective.districtEn} District`}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className={isLight ? 'text-[#BE185D]' : 'text-[#F9A8D4]'}>
                        {story.themeTitle}
                      </span>
                    </div>

                    <h2 className="font-serif text-xl sm:text-2xl font-extrabold leading-snug">
                      {story.headline}
                    </h2>
                  </div>

                  {/* First Half (Readable) + Second Half (Blurred with Sign Up Gate Unless Unlocked) */}
                  <div
                    className={`space-y-2.5 text-[13px] sm:text-[14.5px] leading-relaxed pt-2 border-t ${
                      isLight
                        ? 'text-[#1E293B] border-[#E2DCD2]'
                        : 'text-[#FAF5EA]/90 border-white/10'
                    }`}
                  >
                    {firstHalf.map((line, idx) => (
                      <p key={idx}>{line}</p>
                    ))}

                    {isMemberUnlocked ? (
                      secondHalf.map((line, idx) => <p key={`full-${idx}`}>{line}</p>)
                    ) : (
                      <div className="relative mt-2 rounded-2xl overflow-hidden">
                        {/* Blurred remaining lines */}
                        <div
                          aria-hidden="true"
                          className="space-y-2.5 blur-[5.5px] select-none pointer-events-none opacity-65 py-2"
                        >
                          {secondHalf.map((line, idx) => (
                            <p key={`blur-${idx}`}>{line}</p>
                          ))}
                        </div>

                        {/* Translucent Scrim + "To know more, please sign up" CTA */}
                        <div
                          className={`absolute inset-0 flex flex-col items-center justify-center text-center p-4 sm:p-6 ${
                            isLight
                              ? 'bg-gradient-to-b from-[#FFFFFF]/65 via-[#FFFFFF]/88 to-[#FAF8F5]/95'
                              : 'bg-gradient-to-b from-[#160813]/65 via-[#160813]/88 to-[#120710]/96'
                          }`}
                        >
                          <span
                            className={`w-10 h-10 rounded-full border flex items-center justify-center mb-2.5 shadow-sm ${
                              isLight
                                ? 'bg-[#FDF2F8] border-[#FBCFE8] text-[#BE185D]'
                                : 'bg-[#DB2777]/20 border-[#F472B6]/40 text-[#F9A8D4]'
                            }`}
                          >
                            <Lock className="w-4 h-4" />
                          </span>

                          <p className="font-serif text-base sm:text-lg font-extrabold leading-snug max-w-xs">
                            {lang === 'bn'
                              ? 'আরো জানতে দয়া করে সাইন আপ করো'
                              : 'To know more, please sign up'}
                          </p>
                          <p
                            className={`text-xs mt-1 max-w-xs leading-relaxed ${
                              isLight ? 'text-[#334155]' : 'text-[#FAF5EA]/78'
                            }`}
                          >
                            {lang === 'bn'
                              ? 'পুরো গল্পটি পড়তে আর আমাদের সবার সাথে যুক্ত হতে সাইন আপ করো।'
                              : 'Join QT-BHARATH to read the rest of this story and connect with grassroots voices.'}
                          </p>

                          <button
                            type="button"
                            onClick={onOpenJoin}
                            className="mt-3.5 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#E11D48] via-[#DB2777] to-[#BE185D] text-white font-serif text-xs sm:text-sm font-bold shadow-[0_8px_20px_-4px_rgba(219,39,119,0.55)] hover:opacity-95 transition-opacity cursor-pointer inline-flex items-center gap-1.5"
                          >
                            <span>{lang === 'bn' ? 'সাইন আপ করো' : 'Sign Up'}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Story Footer Navigation */}
                  <div
                    className={`pt-3 border-t flex flex-wrap items-center justify-between gap-2.5 ${
                      isLight ? 'border-[#E2DCD2]' : 'border-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleSwitchCollective(-1)}
                        className={`px-3.5 py-2 rounded-full border text-xs font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                          isLight
                            ? 'bg-[#FAF8F5] border-[#E2DCD2] text-[#0F172A] hover:bg-[#EFECE4]'
                            : 'bg-white/5 border-white/15 text-[#FAF5EA] hover:bg-white/10'
                        }`}
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>{lang === 'bn' ? 'আগের গল্প' : 'Previous'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSwitchCollective(1)}
                        className={`px-3.5 py-2 rounded-full border text-xs font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                          isLight
                            ? 'bg-[#FAF8F5] border-[#E2DCD2] text-[#0F172A] hover:bg-[#EFECE4]'
                            : 'bg-white/5 border-white/15 text-[#FAF5EA] hover:bg-white/10'
                        }`}
                      >
                        <span>{lang === 'bn' ? 'পরের গল্প' : 'Next'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={onOpenJoin}
                      className="px-4 py-2 rounded-full bg-gradient-to-r from-[#E11D48] to-[#DB2777] text-white text-xs font-bold cursor-pointer hover:opacity-95 transition-opacity"
                    >
                      {lang === 'bn' ? 'দলের সাথে যুক্ত হও' : 'Connect With Us'}
                    </button>
                  </div>
                </article>
              </div>
            );
          })()}
        </div>
      </div>

      {/* Consistent Compact Bottom Tab Bar */}
      <nav
        aria-label="Stories navigation"
        className={`relative z-30 shrink-0 border-t backdrop-blur-md transition-colors ${navBarClass}`}
      >
        <div className="max-w-lg mx-auto grid grid-cols-4 h-12 sm:h-13">
          <button
            type="button"
            onClick={onBackHome}
            className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold opacity-80 hover:opacity-100 cursor-pointer transition-opacity"
          >
            <Home className="w-4 h-4" />
            <span>{lang === 'bn' ? 'নীড়' : 'Home'}</span>
          </button>

          <button
            type="button"
            onClick={onBackToExplore}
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
            <span className={isLight ? 'text-[#0F766E]' : 'text-[#F9A8D4]'}>
              {lang === 'bn' ? 'ঘুরে দেখো' : 'Explore'}
            </span>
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
            <span>{isPlayingAudio ? (lang === 'bn' ? 'শুনছো' : 'Playing') : lang === 'bn' ? 'কথা শোনো' : 'Talk'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenJoin}
            className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold opacity-80 hover:opacity-100 cursor-pointer transition-opacity"
          >
            <User className="w-4 h-4" />
            <span>{lang === 'bn' ? 'নিজের জায়গা' : 'My Space'}</span>
          </button>
        </div>
      </nav>
    </div>
  );
}

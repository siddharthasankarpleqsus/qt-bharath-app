import React from 'react';
import { motion } from 'motion/react';
import { Menu, Sun, Moon } from 'lucide-react';
import { QTBharathLogo } from './BrandEmblems';

interface TopBrandBarProps {
  lang: 'en' | 'bn';
  onToggleLang: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onLogoClick: () => void;
  onOpenMenu: () => void;
}

export function TopBrandBar({
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  onLogoClick,
  onOpenMenu,
}: TopBrandBarProps) {
  const isLight = theme === 'light';

  return (
    <nav
      aria-label="Primary controls"
      className="relative z-30 shrink-0 w-full max-w-5xl mx-auto px-3.5 sm:px-6 pt-2.5 sm:pt-3 pb-1 flex items-center justify-between gap-2"
    >
      {/* Left: QT-BHARATH Octopus Logo & Wordmark (Always visible on every page) */}
      <button
        type="button"
        onClick={onLogoClick}
        aria-label="QT-BHARATH Home"
        className="flex items-center gap-1.5 sm:gap-2 shrink-0 cursor-pointer group rounded-full pr-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F472B6]"
      >
        <QTBharathLogo className="w-7 h-7 sm:w-9 sm:h-9 shrink-0 transition-transform duration-200 group-hover:scale-105" />
        <span
          className={`font-serif text-[13px] sm:text-base font-extrabold tracking-[0.08em] sm:tracking-[0.1em] whitespace-nowrap ${
            isLight ? 'text-[#0F172A]' : 'text-[#FAF5EA]'
          }`}
        >
          QT-BHARATH
        </span>
      </button>

      {/* Right: Theme Switcher + English / বাংলা Pill + Menu */}
      <div className="flex items-center gap-1 sm:gap-2 shrink-0">
        <div
          role="group"
          aria-label="Theme mode"
          className={`flex items-center p-0.5 rounded-full backdrop-blur-md border shrink-0 transition-colors ${
            isLight
              ? 'bg-[#FFFFFF]/92 border-[#E2DCD2] shadow-[0_2px_8px_rgba(15,23,42,0.08)]'
              : 'bg-[#1D0B18]/88 border-[#F472B6]/28 shadow-[0_2px_10px_rgba(0,0,0,0.35)]'
          }`}
        >
          <button
            type="button"
            onClick={() => {
              if (isLight) onToggleTheme();
            }}
            aria-pressed={!isLight}
            aria-label="Dark theme"
            className={`px-2 py-1 rounded-full text-[10px] sm:text-[11px] font-bold flex items-center gap-1 transition-all cursor-pointer ${
              !isLight
                ? 'bg-[#EC4899] text-white shadow-xs'
                : 'text-[#1E293B] hover:text-[#0F172A]'
            }`}
          >
            <Moon className="w-3 h-3" />
            <span className="hidden sm:inline">Dark</span>
          </button>
          <button
            type="button"
            onClick={() => {
              if (!isLight) onToggleTheme();
            }}
            aria-pressed={isLight}
            aria-label="Light theme"
            className={`px-2 py-1 rounded-full text-[10px] sm:text-[11px] font-bold flex items-center gap-1 transition-all cursor-pointer ${
              isLight
                ? 'bg-[#0F172A] text-[#FACC15] shadow-xs'
                : 'text-[#FAF5EA]/80 hover:text-white'
            }`}
          >
            <Sun className="w-3 h-3" />
            <span className="hidden sm:inline">Light</span>
          </button>
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          onClick={onToggleLang}
          aria-label="Toggle language between English and Bangla"
          className={`px-2.5 sm:px-3 py-1 rounded-full backdrop-blur-md border text-[10.5px] sm:text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            isLight
              ? 'bg-[#FFFFFF]/92 hover:bg-[#FFFFFF] border-[#E2DCD2] text-[#0F172A] shadow-[0_2px_8px_rgba(15,23,42,0.08)]'
              : 'bg-[#1D0B18]/88 hover:bg-[#2A1023] border-[#F472B6]/28 text-[#FAF5EA] shadow-[0_2px_10px_rgba(0,0,0,0.35)]'
          }`}
        >
          <span className="sm:hidden">{lang === 'bn' ? 'বাংলা | EN' : 'EN | বাংলা'}</span>
          <span className="hidden sm:inline">
            {lang === 'bn' ? 'বাংলা | English' : 'English | বাংলা'}
          </span>
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.94 }}
          onClick={onOpenMenu}
          aria-label="Open menu"
          className={`w-8 h-8 rounded-full backdrop-blur-md border flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
            isLight
              ? 'bg-[#FFFFFF]/92 hover:bg-[#FFFFFF] border-[#E2DCD2] text-[#0F172A] shadow-[0_2px_8px_rgba(15,23,42,0.08)]'
              : 'bg-[#1D0B18]/88 hover:bg-[#2A1023] border-[#F472B6]/28 text-[#FAF5EA] shadow-[0_2px_10px_rgba(0,0,0,0.35)]'
          }`}
        >
          <Menu className="w-4 h-4" />
        </motion.button>
      </div>
    </nav>
  );
}

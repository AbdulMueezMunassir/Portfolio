import React, { useState } from 'react';
import { FileText, Menu, X, Github, Linkedin, Moon, Sun, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../data';
import type { ThemeMode } from '../App';

interface NavbarProps {
  onOpenCv: () => void;
  onOpenContact: () => void;
  avatarUrl?: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onSelectTheme?: (theme: ThemeMode) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenCv,
  onOpenContact,
  avatarUrl,
  theme,
  onToggleTheme,
  onSelectTheme,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 pointer-events-none">
      <div className="max-w-7xl mx-auto px-2.5 sm:px-5 lg:px-6 pt-2">
        <div className="pointer-events-auto w-full glass-nav rounded-2xl px-3 sm:px-4 py-2 sm:py-2.5 shadow-xl shadow-slate-900/10 dark:shadow-cyan-950/20 transition-all duration-300">
          <div className="flex items-center justify-between gap-2 sm:gap-3 min-w-0">
            {/* Logo & Name */}
            <a
              href="#home"
              className="flex items-center gap-2 sm:gap-2.5 group focus:outline-none shrink-0 min-w-0"
              id="nav-logo-btn"
            >
              {/* Header Profile Image */}
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl overflow-hidden border-2 border-sky-500/60 dark:border-cyan-400/60 p-0.5 flex items-center justify-center bg-slate-900 shadow-md shadow-cyan-500/15 group-hover:scale-105 group-hover:border-sky-400 dark:group-hover:border-cyan-300 transition-all duration-300 relative shrink-0">
                <img
                  src={avatarUrl || PERSONAL_INFO.avatarUrl}
                  alt="Abdul Mueez"
                  className="w-full h-full object-cover object-top rounded-lg"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (target.src !== 'https://github.com/AbdulMueezMunassir.png') {
                      target.src = 'https://github.com/AbdulMueezMunassir.png';
                    }
                  }}
                />
              </div>
              <div className="flex flex-col justify-center min-w-0">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 whitespace-nowrap truncate">
                    Abdul Mueez
                  </span>
                  <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" title="Available for hire" />
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium hidden sm:block leading-tight mt-0.5 whitespace-nowrap">
                  Full-Stack Developer
                </p>
              </div>
            </a>

            {/* Desktop Navigation Links with Border & Decent Hover */}
            <nav className="hidden xl:flex items-center justify-center gap-1.5 mx-auto min-w-0">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap border border-slate-200/90 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] text-slate-700 dark:text-slate-300 hover:border-sky-400/70 dark:hover:border-cyan-400/50 hover:bg-sky-50/90 dark:hover:bg-cyan-500/10 hover:text-sky-700 dark:hover:text-cyan-300 hover:-translate-y-0.5 hover:shadow-sm transition-all duration-200"
                >
                  {link.name}
                </a>
              ))}
            </nav>

          {/* Action CTAs */}
          <div className="hidden xl:flex items-center gap-1.5 shrink-0 min-w-0">
            {/* Theme Selector Pill */}
            <div className="flex items-center p-0.5 rounded-xl bg-slate-100/90 dark:bg-slate-800/80 border border-slate-200 dark:border-white/10 shadow-sm gap-0.5">
              <button
                onClick={() => (onSelectTheme ? onSelectTheme('clean-light') : onToggleTheme())}
                id="theme-btn-clean-light"
                title="Light Theme"
                aria-label="Select Light Theme"
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  theme === 'clean-light'
                    ? 'bg-amber-400/25 border border-amber-400/70 text-amber-800 shadow-[0_0_10px_rgba(251,191,36,0.35)]'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-white/60 dark:hover:bg-white/5'
                }`}
              >
                <div className="relative flex items-center justify-center">
                  <Sun
                    className={`w-3.5 h-3.5 transition-transform ${
                      theme === 'clean-light'
                        ? 'text-amber-600 animate-[spin_20s_linear_infinite]'
                        : 'text-slate-400'
                    }`}
                  />
                </div>
                <span className="text-[11px] font-medium">Light</span>
              </button>

              <button
                onClick={() => (onSelectTheme ? onSelectTheme('deep-midnight') : onToggleTheme())}
                id="theme-btn-deep-midnight"
                title="Dark Theme"
                aria-label="Select Dark Theme"
                className={`flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  theme === 'deep-midnight'
                    ? 'bg-cyan-500/20 border border-cyan-400/50 text-cyan-300 shadow-[0_0_10px_rgba(6,182,212,0.3)]'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-white/60 dark:hover:bg-white/5'
                }`}
              >
                <Moon
                  className={`w-3.5 h-3.5 ${
                    theme === 'deep-midnight' ? 'text-cyan-400' : 'text-slate-500 dark:text-slate-400'
                  }`}
                />
                <span className="hidden xl:inline text-[11px]">Dark</span>
              </button>
            </div>

            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              id="nav-linkedin-button"
              className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/70 dark:bg-slate-800/80 hover:bg-[#0A66C2]/10 dark:hover:bg-[#0A66C2]/20 border border-slate-200 dark:border-white/10 hover:border-[#0A66C2]/60 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-[#0A66C2] dark:hover:text-white transition-all shadow-sm group whitespace-nowrap"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-3.5 h-3.5 text-[#0A66C2] group-hover:scale-110 transition-transform" />
              <span>LinkedIn</span>
            </a>

            <button
              onClick={onOpenCv}
              id="nav-cv-button"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/70 dark:bg-slate-800/80 hover:bg-sky-50 dark:hover:bg-slate-700/80 border border-slate-200 dark:border-white/10 hover:border-sky-400 dark:hover:border-cyan-500/40 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-sky-700 dark:hover:text-cyan-300 transition-all shadow-sm group cursor-pointer whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5 text-sky-600 dark:text-cyan-400 group-hover:rotate-6 transition-transform" />
              <span>Resume / CV</span>
            </button>

            <a
              href="#contact"
              id="nav-hire-btn"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-linear-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-semibold shadow-md shadow-cyan-500/20 hover:shadow-cyan-500/35 transition-all duration-200 active:scale-95 whitespace-nowrap"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Get in Touch</span>
            </a>
          </div>

          {/* Compact actions and navigation menu below wide desktop (375px mobile & tablet) */}
          <div className="flex xl:hidden items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Theme toggle */}
            <button
              onClick={onToggleTheme}
              className="p-2 rounded-xl bg-white/75 dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-sky-400 dark:hover:border-cyan-400/50 text-slate-700 dark:text-slate-200 transition cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === 'clean-light' ? <Moon className="w-4 h-4 text-slate-700" /> : <Sun className="w-4 h-4 text-amber-300" />}
            </button>

            {/* CV button (visible on sm+ / tablet) */}
            <button
              onClick={onOpenCv}
              className="px-2.5 py-2 rounded-xl bg-white/75 dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-sky-400 dark:hover:border-cyan-400/50 text-slate-700 dark:text-slate-200 text-xs font-semibold transition hidden sm:inline-flex items-center gap-1.5 cursor-pointer"
              aria-label="Open CV"
            >
              <FileText className="w-4 h-4 text-sky-600 dark:text-cyan-400" />
              <span className="hidden md:inline">CV</span>
            </button>

            {/* Mobile menu */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-white/75 dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-sky-400 dark:hover:border-cyan-400/50 text-slate-700 dark:text-slate-200 transition cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile, tablet, and compact laptop navigation */}
        {mobileMenuOpen && (
          <div className="xl:hidden mt-3 pt-3 border-t border-slate-200/80 dark:border-white/10 space-y-2.5 pb-2 max-h-[calc(100vh-6rem)] overflow-y-auto">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-xl text-xs sm:text-sm font-medium text-center border border-slate-200/90 dark:border-white/10 bg-white/70 dark:bg-white/[0.04] text-slate-700 dark:text-slate-200 hover:border-sky-400 dark:hover:border-cyan-400/50 hover:bg-sky-50 dark:hover:bg-cyan-500/10 hover:text-sky-700 dark:hover:text-cyan-300 transition-all"
                >
                  {link.name}
                </a>
              ))}
            </div>
            <div className="pt-1 flex flex-col gap-2">
              {/* Mobile Theme Toggle Card */}
              <div className="p-3 rounded-2xl bg-slate-100/90 dark:bg-slate-800/80 border border-slate-200 dark:border-white/10 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`p-1.5 rounded-lg transition-all ${
                        theme === 'clean-light'
                          ? 'bg-amber-500/20 text-amber-600 shadow-[0_0_12px_rgba(245,158,11,0.35)]'
                          : 'bg-cyan-500/20 text-cyan-400'
                      }`}
                    >
                      {theme === 'clean-light' ? (
                        <Sun className="w-4 h-4 animate-[spin_20s_linear_infinite]" />
                      ) : (
                        <Moon className="w-4 h-4" />
                      )}
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                        <span>Theme:</span>
                        <span
                          className={
                            theme === 'clean-light'
                              ? 'text-amber-700 dark:text-amber-300 font-bold'
                              : 'text-cyan-300 font-semibold'
                          }
                        >
                          {theme === 'clean-light' ? 'Light' : 'Dark'}
                        </span>
                      </div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400">
                        {theme === 'clean-light'
                          ? 'Clean, bright workspace'
                          : 'Low-glare dark workspace'}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Direct Theme Select Buttons */}
                <div className="grid grid-cols-2 gap-1.5 pt-1">
                  <button
                    onClick={() =>
                      onSelectTheme ? onSelectTheme('clean-light') : onToggleTheme()
                    }
                    className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-xl text-xs transition-all cursor-pointer ${
                      theme === 'clean-light'
                        ? 'bg-amber-400/25 border border-amber-400/70 text-amber-800 font-bold shadow-[0_0_10px_rgba(251,191,36,0.35)]'
                        : 'bg-white/60 dark:bg-slate-900/60 border border-slate-200 dark:border-white/5 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    <Sun
                      className={`w-3.5 h-3.5 ${
                        theme === 'clean-light'
                          ? 'text-amber-700 animate-[spin_20s_linear_infinite]'
                          : ''
                      }`}
                    />
                    <span>Light</span>
                  </button>
                  <button
                    onClick={() =>
                      onSelectTheme ? onSelectTheme('deep-midnight') : onToggleTheme()
                    }
                    className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-xl text-xs transition-all cursor-pointer ${
                      theme === 'deep-midnight'
                        ? 'bg-cyan-500/20 border border-cyan-400/50 text-cyan-300 font-bold shadow-[0_0_8px_rgba(6,182,212,0.3)]'
                        : 'bg-white/60 dark:bg-slate-900/60 border border-slate-200 dark:border-white/5 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    <Moon className="w-3.5 h-3.5" />
                    <span>Dark</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-2.5 rounded-xl bg-[#0A66C2]/10 dark:bg-[#0A66C2]/20 border border-[#0A66C2]/40 text-sky-800 dark:text-sky-200 text-xs font-semibold flex items-center justify-center gap-2 hover:bg-[#0A66C2]/20 transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-[#0A66C2]" />
                  <span>LinkedIn</span>
                </a>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenCv();
                  }}
                  className="w-full py-2.5 rounded-xl bg-white/80 dark:bg-slate-800/90 border border-slate-200 dark:border-white/10 text-sky-700 dark:text-cyan-300 text-xs font-semibold flex items-center justify-center gap-2 hover:border-sky-400 transition-colors cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>Resume / CV</span>
                </button>
              </div>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2.5 rounded-xl bg-linear-to-r from-cyan-500 to-blue-600 text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-md shadow-cyan-500/20"
              >
                <Send className="w-4 h-4" />
                <span>Get in Touch</span>
              </a>
            </div>
          </div>
        )}
        </div>
      </div>
    </header>
  );
};
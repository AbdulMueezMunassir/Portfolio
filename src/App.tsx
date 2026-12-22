import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import Hero from './components/Hero';
import { PERSONAL_INFO } from './data';
import { AuthProvider } from './context/AuthContext';
import { PortfolioDataProvider } from './context/PortfolioDataContext';
import { AnimatedBackground } from './components/AnimatedBackground';
import { BackToTop } from './components/BackToTop';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ThemeMode } from './types';
export type { ThemeMode };

// Lazy-load below-the-fold sections and heavy modals for faster First Contentful Paint
const About = React.lazy(() =>
  import('./components/About').then((mod) => ({ default: mod.About }))
);
const Projects = React.lazy(() =>
  import('./components/Projects').then((mod) => ({ default: mod.Projects }))
);
const Skills = React.lazy(() =>
  import('./components/Skills').then((mod) => ({ default: mod.Skills }))
);
const Experience = React.lazy(() =>
  import('./components/Experience').then((mod) => ({ default: mod.Experience }))
);
const Contact = React.lazy(() =>
  import('./components/Contact').then((mod) => ({ default: mod.Contact }))
);
const Footer = React.lazy(() =>
  import('./components/Footer').then((mod) => ({ default: mod.Footer }))
);
const CvModal = React.lazy(() =>
  import('./components/CvModal').then((mod) => ({ default: mod.CvModal }))
);

function PortfolioApp() {
  const getStoredTheme = (): ThemeMode => {
    if (typeof window === 'undefined') return 'clean-light';
    const saved = window.localStorage.getItem('am_theme_pref');
    if (saved === 'deep-midnight' || saved === 'clean-light') {
      return saved;
    }
    return 'clean-light';
  };

  const getStoredAvatar = (): string => {
    if (typeof window === 'undefined') return PERSONAL_INFO.avatarUrl || '/avatar.png';
    return window.localStorage.getItem('am_custom_avatar') || PERSONAL_INFO.avatarUrl || '/avatar.png';
  };

  const [isCvOpen, setIsCvOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>(getStoredTheme);
  const [avatarUrl, setAvatarUrl] = useState<string>(getStoredAvatar);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'deep-midnight');
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('am_theme_pref', theme);
      window.localStorage.setItem('am_theme', theme);
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'deep-midnight' ? 'clean-light' : 'deep-midnight'));
  };

  const handleUpdateAvatar = (newUrl: string) => {
    setAvatarUrl(newUrl);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('am_custom_avatar', newUrl);
    }
  };

  const handleOpenContact = () => {
    const contactElement = document.getElementById('contact');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen isolate bg-(--bg-canvas) text-(--text-primary) relative selection:bg-cyan-500/30 selection:text-cyan-200 transition-colors duration-500">
      {/* Dynamic Atomic ambient background */}
      <AnimatedBackground theme={theme} />

      {/* Navigation Header */}
      <Navbar
        onOpenCv={() => setIsCvOpen(true)}
        onOpenContact={handleOpenContact}
        avatarUrl={avatarUrl}
        theme={theme}
        onToggleTheme={toggleTheme}
        onSelectTheme={setTheme}
      />

      {/* Main Content */}
      <main className="relative z-10">
        <Hero
          onOpenCv={() => setIsCvOpen(true)}
          avatarUrl={avatarUrl}
          onUpdateAvatar={handleUpdateAvatar}
        />
        <React.Suspense fallback={<div className="py-20" />}>
          <About />
          <Projects />
          <Skills />
          <Experience />
          <Contact />
        </React.Suspense>
      </main>

      {/* Clean Footer */}
      <React.Suspense fallback={null}>
        <Footer
          onOpenCv={() => setIsCvOpen(true)}
          avatarUrl={avatarUrl}
        />
      </React.Suspense>

      {/* Interactive CV Modal (Printable & Copyable, loaded on-demand) */}
      <React.Suspense fallback={null}>
        {isCvOpen && (
          <CvModal
            isOpen={isCvOpen}
            onClose={() => setIsCvOpen(false)}
            avatarUrl={avatarUrl}
          />
        )}
      </React.Suspense>

      {/* Floating Back to Top Button */}
      <BackToTop />

      {/* Floating Direct WhatsApp Button */}
      <FloatingWhatsApp />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <PortfolioDataProvider>
        <PortfolioApp />
      </PortfolioDataProvider>
    </AuthProvider>
  );
}

import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Sparkles, Images, Film, BookOpen, Compass } from 'lucide-react';
import { InstagramIcon, YoutubeIcon } from './Icons';
import { STUDIO_DETAILS } from '../data/weddingData';

interface NavbarProps {
  onMenuClick: () => void;
  onOpenContact?: () => void;
  isMenuOpen?: boolean;
}

const TRACKED_SECTIONS = [
  { id: 'hero', num: '01', label: 'Home' },
  { id: 'about', num: '02', label: 'Story' },
  { id: 'spotlight', num: '03', label: 'Gallery' },
  { id: 'lookbook', num: '04', label: 'Lookbook' },
  { id: 'testimonials', num: '05', label: 'Praise' },
  { id: 'videos', num: '06', label: 'Films' },
  { id: 'packages', num: '07', label: 'Collections' },
  { id: 'faq-section', num: '08', label: 'FAQ' },
  { id: 'contact', num: '09', label: 'Inquire' },
];

const DESKTOP_LEFT_LINKS = [
  { id: 'about', label: 'Story' },
  { id: 'spotlight', label: 'Gallery' },
  { id: 'lookbook', label: 'Lookbook' },
];

const DESKTOP_RIGHT_LINKS = [
  { id: 'videos', label: 'Films' },
  { id: 'packages', label: 'Collections' },
];

const MOBILE_DOCK_TABS = [
  { id: 'spotlight', label: 'Gallery', Icon: Images },
  { id: 'lookbook', label: 'Lookbook', Icon: BookOpen },
  { id: 'videos', label: 'Films', Icon: Film },
];

export const Navbar: React.FC<NavbarProps> = ({
  onMenuClick,
  onOpenContact,
  isMenuOpen = false,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 56);

      const viewportAnchor = window.scrollY + window.innerHeight * 0.35;
      let current = 'hero';
      for (const sec of TRACKED_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el && el.offsetTop <= viewportAnchor) {
          current = sec.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    if (id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const currentChapter =
    TRACKED_SECTIONS.find((s) => s.id === activeSection) ?? TRACKED_SECTIONS[0];

  return (
    <>
      {/* ================================================================= */}
      {/* DESKTOP / LAPTOP NAVIGATION — Floating Obsidian Atelier Header    */}
      {/* ================================================================= */}
      <header
        className={`hidden md:block fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled ? 'pt-3 px-6 lg:px-10' : 'pt-0 px-0'
        }`}
      >
        <nav
          aria-label="Primary desktop navigation"
          className={`relative mx-auto transition-all duration-500 overflow-hidden ${
            scrolled
              ? 'max-w-[1360px] rounded-full bg-[#0d0b0a]/95 backdrop-blur-xl border border-[#E6CFA0]/25 shadow-[0_20px_50px_-18px_rgba(0,0,0,0.8)] px-6 lg:px-8 py-3'
              : 'max-w-full rounded-none bg-gradient-to-b from-black/75 via-black/35 to-transparent border-b border-white/10 px-6 lg:px-10 py-5'
          }`}
        >
          {/* Reading progress champagne hairline */}
          <motion.div
            style={{ scaleX }}
            className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-[#C89B3C] via-[#E6CFA0] to-[#C89B3C] origin-left pointer-events-none"
          />

          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 lg:gap-4">
            {/* LEFT: Atelier Index Trigger + Primary Chapters */}
            <div className="flex items-center gap-4 lg:gap-7 min-w-0">
              <button
                type="button"
                onClick={onMenuClick}
                aria-label="Open full navigation index"
                aria-expanded={isMenuOpen}
                className="group shrink-0 inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full border border-white/25 hover:border-[#E6CFA0]/75 bg-white/[0.06] hover:bg-[#E6CFA0]/15 text-white transition-all duration-300"
              >
                <span className="flex flex-col gap-[4px] w-4">
                  <span className="block h-[1.5px] w-4 bg-[#E6CFA0] transition-transform duration-300 group-hover:translate-x-0.5" />
                  <span className="block h-[1.5px] w-2.5 bg-white transition-all duration-300 group-hover:w-4" />
                </span>
                <span className="text-[10px] font-black uppercase tracking-[0.26em] text-white group-hover:text-[#E6CFA0] transition-colors">
                  Index
                </span>
              </button>

              <div className="flex items-center gap-4 lg:gap-6">
                {DESKTOP_LEFT_LINKS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollTo(item.id)}
                      className={`relative py-1 text-[10px] font-black uppercase tracking-[0.26em] transition-colors duration-300 whitespace-nowrap ${
                        isActive
                          ? 'text-[#E6CFA0]'
                          : 'text-white/80 hover:text-white'
                      }`}
                    >
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="desktopNavDot"
                          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                          className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#E6CFA0]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* CENTER: Brand Crest */}
            <button
              type="button"
              onClick={() => scrollTo('hero')}
              className="group flex flex-col items-center cursor-pointer select-none focus:outline-none px-2 shrink-0"
              aria-label="The DRK Weddings Home"
            >
              <img
                src="/assets/logos/drk-logo-clean-white.png"
                alt="The DRK Weddings"
                className={`w-auto object-contain transition-all duration-500 group-hover:opacity-85 ${
                  scrolled ? 'h-9' : 'h-10'
                }`}
                onError={(e) => {
                  const target = e.currentTarget;
                  target.style.display = 'none';
                  const fallback = target.nextElementSibling as HTMLElement;
                  if (fallback) fallback.style.display = 'block';
                }}
              />
              <span
                style={{ display: 'none' }}
                className="font-serif text-xl tracking-tight font-medium text-white whitespace-nowrap"
              >
                THE DRK WEDDINGS
              </span>
            </button>

            {/* RIGHT: Secondary Chapters + Social Micro-Icons + Book CTA */}
            <div className="flex items-center justify-end gap-4 lg:gap-6 min-w-0">
              <div className="flex items-center gap-4 lg:gap-6">
                {DESKTOP_RIGHT_LINKS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollTo(item.id)}
                      className={`relative py-1 text-[10px] font-black uppercase tracking-[0.26em] transition-colors duration-300 whitespace-nowrap ${
                        isActive
                          ? 'text-[#E6CFA0]'
                          : 'text-white/80 hover:text-white'
                      }`}
                    >
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="desktopNavDot"
                          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                          className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#E6CFA0]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1 pl-3 border-l border-white/15 shrink-0">
                <a
                  href={STUDIO_DETAILS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="p-2 rounded-full text-white/80 hover:text-[#E6CFA0] hover:bg-white/10 transition-all"
                >
                  <InstagramIcon className="w-3.5 h-3.5" />
                </a>
                <a
                  href={STUDIO_DETAILS.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="p-2 rounded-full text-white/80 hover:text-[#E6CFA0] hover:bg-white/10 transition-all"
                >
                  <YoutubeIcon className="w-3.5 h-3.5" />
                </a>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (onOpenContact) onOpenContact();
                  else scrollTo('contact');
                }}
                className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[#E6CFA0] hover:bg-white text-stone-950 px-4 lg:px-5 py-2.5 text-[10px] font-black uppercase tracking-[0.22em] transition-all duration-300 shadow-sm whitespace-nowrap"
              >
                <Sparkles size={11} />
                <span>Book Date</span>
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* ================================================================= */}
      {/* MOBILE TOP BAR — Minimal Live Chapter Strip                       */}
      {/* ================================================================= */}
      <header
        className={`md:hidden fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0d0b0a]/90 backdrop-blur-xl border-b border-white/10 shadow-lg'
            : 'bg-gradient-to-b from-black/75 via-black/30 to-transparent'
        }`}
      >
        <div className="px-4 py-3 flex items-center justify-between gap-2">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => scrollTo('hero')}
            className="flex items-center focus:outline-none"
            aria-label="The DRK Weddings Home"
          >
            <img
              src="/assets/logos/drk-logo-clean-white.png"
              alt="The DRK Weddings"
              className="h-7 w-auto object-contain"
              onError={(e) => {
                const target = e.currentTarget;
                target.style.display = 'none';
                const fallback = target.nextElementSibling as HTMLElement;
                if (fallback) fallback.style.display = 'block';
              }}
            />
            <span
              style={{ display: 'none' }}
              className="font-serif text-sm tracking-tight text-white whitespace-nowrap"
            >
              THE DRK
            </span>
          </button>

          {/* Live Scroll Chapter Pill */}
          <button
            type="button"
            onClick={onMenuClick}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.08] border border-white/15 text-[9px] font-black uppercase tracking-[0.22em] text-white/90"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#E6CFA0]" />
            <span className="text-[#E6CFA0] tabular-nums">{currentChapter.num}</span>
            <span className="text-white/40">·</span>
            <span>{currentChapter.label}</span>
          </button>

          {/* Compact Book CTA */}
          <button
            type="button"
            onClick={() => {
              if (onOpenContact) onOpenContact();
              else scrollTo('contact');
            }}
            className="px-3.5 py-1.5 rounded-full bg-[#E6CFA0] text-stone-950 text-[9px] font-black uppercase tracking-[0.22em] whitespace-nowrap active:scale-95 transition-transform"
          >
            Book
          </button>
        </div>

        {/* Thin reading progress bar */}
        <motion.div
          style={{ scaleX }}
          className="h-[1.5px] bg-gradient-to-r from-[#C89B3C] via-[#E6CFA0] to-[#C89B3C] origin-left"
        />
      </header>

      {/* ================================================================= */}
      {/* MOBILE FLOATING BOTTOM CINEMA DOCK — Unique Thumb-Zone Experience */}
      {/* ================================================================= */}
      <nav
        aria-label="Mobile quick dock"
        className="md:hidden fixed bottom-5 left-3.5 right-[4.75rem] z-50"
      >
        <div className="h-[52px] px-1.5 rounded-full bg-[#0d0b0a]/95 backdrop-blur-xl border border-[#E6CFA0]/30 shadow-[0_14px_38px_-8px_rgba(0,0,0,0.9)] flex items-center justify-between gap-1 overflow-hidden">
          {/* Quick Section Tabs */}
          {MOBILE_DOCK_TABS.map(({ id, label, Icon }) => {
            const isActive = activeSection === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => scrollTo(id)}
                className={`relative flex-1 min-w-0 h-10 px-1 rounded-full flex flex-col items-center justify-center gap-0.5 transition-colors duration-300 ${
                  isActive ? 'text-stone-950' : 'text-white/80 active:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobileDockActive"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#E6CFA0]"
                  />
                )}
                <Icon size={13} strokeWidth={2.1} className="relative z-10 shrink-0" />
                <span className="relative z-10 text-[7.5px] font-black uppercase tracking-[0.08em] leading-none whitespace-nowrap">
                  {label}
                </span>
              </button>
            );
          })}

          {/* Signature Tactile Menu Dial Button */}
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Open mobile cinema menu"
            aria-expanded={isMenuOpen}
            className="shrink-0 h-10 px-3.5 rounded-full bg-white/15 hover:bg-white/20 border border-[#E6CFA0]/45 text-[#E6CFA0] flex flex-col items-center justify-center gap-0.5 active:scale-95 transition-all"
          >
            <Compass size={13} strokeWidth={2.1} />
            <span className="text-[7.5px] font-black uppercase tracking-[0.1em] leading-none text-white">
              Menu
            </span>
          </button>
        </div>
      </nav>
    </>
  );
};

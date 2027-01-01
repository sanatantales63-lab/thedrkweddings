import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Phone, MapPin, ArrowUpRight, MessageCircle } from 'lucide-react';
import { InstagramIcon, YoutubeIcon } from './Icons';
import { STUDIO_DETAILS } from '../data/weddingData';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

interface MenuItem {
  num: string;
  label: string;
  href: string;
  sub: string;
  preview: string;
  caption: string;
}

const MENU_LINKS: MenuItem[] = [
  {
    num: '01',
    label: 'Home',
    href: '#hero',
    sub: 'The Opening Frame',
    preview: '/assets/photos/hero/web/hero-1-1400.jpg',
    caption: 'Rose Petals & Royal Heritage',
  },
  {
    num: '02',
    label: 'About',
    href: '#about',
    sub: 'Editorial • Vol. 01',
    preview: '/assets/photos/curated/about-bridal-grace.jpg',
    caption: 'The Unseen Poetry Since 2017',
  },
  {
    num: '03',
    label: 'Spotlight',
    href: '#spotlight',
    sub: 'Signature Frames',
    preview: '/assets/photos/curated/spotlight-mandap-petals.jpg',
    caption: 'Beneath The Floral Canopy',
  },
  {
    num: '04',
    label: 'Lookbook',
    href: '#lookbook',
    sub: 'Curated Anthology',
    preview: '/assets/photos/curated/lookbook-mandap-joy.jpg',
    caption: 'Stories of Forever',
  },
  {
    num: '05',
    label: 'Films',
    href: '#videos',
    sub: '4K Motion Pictures',
    preview: '/assets/photos/hero/web/hero-3-1400.jpg',
    caption: 'The Poetry of Moving Frames',
  },
  {
    num: '06',
    label: 'Collections',
    href: '#packages',
    sub: 'Bespoke Investment',
    preview: '/assets/photos/curated/lookbook-sandstone-steps.jpg',
    caption: 'Crafted For Your Celebration',
  },
  {
    num: '07',
    label: 'Testimonials',
    href: '#testimonials',
    sub: 'Kind Words',
    preview: '/assets/photos/curated/spotlight-udaipur-terrace.jpg',
    caption: '4.8 ★ Rated · 135+ Google Reviews',
  },
  {
    num: '08',
    label: 'FAQs',
    href: '#faq-section',
    sub: 'Common Inquiries',
    preview: '/assets/photos/curated/about-arch-poetry.jpg',
    caption: 'Travel, Deliverables & Timelines',
  },
  {
    num: '09',
    label: 'Contact',
    href: '#contact',
    sub: 'Reserve Your Date',
    preview: '/assets/photos/curated/contact-bg.jpg',
    caption: "Let's Begin Your Forever",
  },
];

const MOBILE_VISUAL_CARDS = [
  { label: 'Gallery', sub: 'Signature', href: '#spotlight', img: '/assets/photos/curated/spotlight-mandap-petals.jpg' },
  { label: 'Lookbook', sub: 'Anthology', href: '#lookbook', img: '/assets/photos/curated/lookbook-bridal-twirl.jpg' },
  { label: 'Films', sub: '4K Reel', href: '#videos', img: '/assets/photos/hero/web/hero-3-1400.jpg' },
  { label: 'Story', sub: 'Vol. 01', href: '#about', img: '/assets/photos/curated/about-bridal-grace.jpg' },
  { label: 'Book', sub: '2026–27', href: '#contact', img: '/assets/photos/hero/web/hero-1-1400.jpg' },
];

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen }) => {
  const [hoveredIdx, setHoveredIdx] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    MENU_LINKS.forEach((item) => {
      const img = new Image();
      img.src = item.preview;
    });
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, setIsOpen]);

  const handleLinkClick = (href: string) => {
    setIsOpen(false);
    setTimeout(() => {
      if (href === '#hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 180);
  };

  const activePreview = MENU_LINKS[hoveredIdx] ?? MENU_LINKS[0];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100]" role="dialog" aria-modal="true" aria-label="Site navigation">
          {/* =============================================================== */}
          {/* DESKTOP: Full-Canvas Editorial Index + Live Photo Preview       */}
          {/* =============================================================== */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="hidden md:flex fixed inset-0 h-dvh bg-[#0a0807] text-white overflow-hidden flex-col justify-between px-10 py-6 lg:px-14 lg:py-8"
          >
            {/* Subtle film grain + ambient glow */}
            <div aria-hidden className="grain absolute inset-0 pointer-events-none" />
            <div
              aria-hidden
              className="pointer-events-none absolute -top-40 -right-40 w-[38rem] h-[38rem] rounded-full bg-[#C89B3C]/10 blur-[120px]"
            />

            {/* Top bar */}
            <div className="relative z-10 shrink-0 flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-4">
                <img
                  src="/assets/logos/drk-logo-clean-white.png"
                  alt="The DRK Weddings"
                  className="h-9 w-auto object-contain"
                />
                <span className="h-5 w-px bg-white/15" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#E6CFA0]/80">
                  Atelier Index · Est. 2017
                </span>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="group inline-flex items-center gap-3 px-4 py-2 rounded-full border border-white/20 hover:border-[#E6CFA0] text-white/80 hover:text-white transition-all"
                aria-label="Close navigation index"
              >
                <span className="text-[10px] font-black uppercase tracking-[0.3em]">Close</span>
                <X size={16} strokeWidth={1.75} className="group-hover:rotate-90 transition-transform duration-300" />
              </button>
            </div>

            {/* Center Split: Left Navigation Chapters + Right Live Photo Preview */}
            <div className="relative z-10 flex-1 min-h-0 overflow-hidden grid grid-cols-12 gap-10 lg:gap-16 items-center py-4">
              {/* Left: Editorial Chapters */}
              <nav className="col-span-7 max-h-full overflow-y-auto pr-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden flex flex-col justify-center">
                {MENU_LINKS.map((item, idx) => {
                  const isActive = hoveredIdx === idx;
                  return (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: -24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * idx, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <button
                        type="button"
                        onMouseEnter={() => setHoveredIdx(idx)}
                        onFocus={() => setHoveredIdx(idx)}
                        onClick={() => handleLinkClick(item.href)}
                        className="group w-full flex items-center justify-between py-1.5 border-b border-white/[0.06] text-left transition-colors"
                      >
                        <div className="flex items-baseline gap-5">
                          <span
                            className={`text-[10px] font-black uppercase tracking-[0.3em] tabular-nums transition-colors ${
                              isActive ? 'text-[#E6CFA0]' : 'text-white/35'
                            }`}
                          >
                            {item.num}
                          </span>
                          <span
                            className={`font-serif text-[clamp(1.35rem,3.1vh,2.35rem)] leading-[1.15] italic transition-all duration-300 ${
                              isActive
                                ? 'text-[#E6CFA0] translate-x-3'
                                : 'text-white/80 group-hover:text-white'
                            }`}
                          >
                            {item.label}
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span
                            className={`text-[10px] font-black uppercase tracking-[0.26em] transition-colors ${
                              isActive ? 'text-white/80' : 'text-white/30'
                            }`}
                          >
                            {item.sub}
                          </span>
                          <ArrowUpRight
                            size={15}
                            className={`transition-all duration-300 ${
                              isActive
                                ? 'text-[#E6CFA0] opacity-100 translate-x-0'
                                : 'opacity-0 -translate-x-2'
                            }`}
                          />
                        </div>
                      </button>
                    </motion.div>
                  );
                })}
              </nav>

              {/* Right: Live Framed Editorial Preview Plate */}
              <div className="col-span-5 flex items-center justify-center h-full min-h-0 py-3">
                <div className="relative h-full max-h-[min(460px,56vh)] aspect-[3/4] max-w-full">
                  <div
                    aria-hidden
                    className="absolute inset-0 translate-x-3.5 translate-y-3.5 border border-[#C89B3C]/45 pointer-events-none"
                  />
                  <div className="relative w-full h-full overflow-hidden bg-stone-900 shadow-2xl">
                    <AnimatePresence initial={false}>
                      <motion.img
                        key={activePreview.preview}
                        src={activePreview.preview}
                        alt={activePreview.caption}
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute inset-0 w-full h-full object-cover object-top"
                      />
                    </AnimatePresence>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none z-10" />
                    <div className="absolute bottom-5 left-5 right-5 z-20">
                      <span className="text-[9px] font-black uppercase tracking-[0.35em] text-[#E6CFA0] block mb-1">
                        Chapter {activePreview.num}
                      </span>
                      <p className="font-serif italic text-xl text-white">
                        {activePreview.caption}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom bar: Socials + Contact */}
            <div className="relative z-10 shrink-0 pt-4 border-t border-white/10 flex items-center justify-between gap-4 text-xs">
              <div className="flex items-center gap-7">
                <a
                  href={STUDIO_DETAILS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-white/70 hover:text-[#E6CFA0] transition-colors"
                >
                  <InstagramIcon className="w-3.5 h-3.5" />
                  <span>Instagram</span>
                  <ArrowUpRight size={12} className="opacity-60" />
                </a>
                <a
                  href={STUDIO_DETAILS.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-white/70 hover:text-[#E6CFA0] transition-colors"
                >
                  <YoutubeIcon className="w-3.5 h-3.5" />
                  <span>YouTube</span>
                  <ArrowUpRight size={12} className="opacity-60" />
                </a>
                <a
                  href={`https://wa.me/${STUDIO_DETAILS.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  <MessageCircle size={13} />
                  <span>WhatsApp</span>
                </a>
              </div>

              <div className="flex items-center gap-6 text-[11px] text-white/55">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={13} className="text-[#C89B3C]" />
                  Canary Hill Rd, Dipugarha, Hazaribagh · {STUDIO_DETAILS.hours}
                </span>
                <a
                  href={`tel:${STUDIO_DETAILS.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <Phone size={13} className="text-[#C89B3C]" />
                  {STUDIO_DETAILS.phone}
                </a>
              </div>
            </div>
          </motion.div>

          {/* =============================================================== */}
          {/* MOBILE: Unique Velvet Aperture Sheet + Visual Chapter Carousel  */}
          {/* =============================================================== */}
          <div className="md:hidden fixed inset-0 flex flex-col justify-end">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/75 backdrop-blur-md"
            />

            {/* Rising Curved Velvet Cinema Sheet */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-h-[92svh] rounded-t-[2rem] bg-[#0d0b0a] border-t border-[#E6CFA0]/30 text-white flex flex-col overflow-hidden shadow-[0_-25px_70px_rgba(0,0,0,0.9)]"
            >
              {/* Viewfinder top accent + drag handle */}
              <div className="pt-3 pb-2 flex justify-center shrink-0">
                <span className="w-12 h-1 rounded-full bg-[#E6CFA0]/40" />
              </div>

              {/* Header */}
              <div className="px-6 pt-2 pb-4 flex items-center justify-between border-b border-white/10 shrink-0">
                <div>
                  <span className="text-[9px] font-black uppercase tracking-[0.35em] text-[#E6CFA0] block">
                    The DRK Cinema Menu
                  </span>
                  <span className="font-serif italic text-xl text-white">
                    Explore Chapters
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close mobile menu"
                  className="w-10 h-10 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white active:scale-90 transition-transform"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Scrollable Sheet Body */}
              <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
                {/* Swipeable Visual Photo Cards */}
                <div>
                  <span className="text-[9px] font-black uppercase tracking-[0.32em] text-white/45 block mb-3">
                    Quick Visual Jump · Swipe
                  </span>
                  <div className="flex gap-3 overflow-x-auto pb-1 -mx-6 px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    {MOBILE_VISUAL_CARDS.map((card, i) => (
                      <motion.button
                        key={card.label}
                        type="button"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.06 * i, duration: 0.35 }}
                        onClick={() => handleLinkClick(card.href)}
                        className="relative shrink-0 w-28 h-36 rounded-2xl overflow-hidden border border-white/15 bg-stone-900 text-left active:scale-95 transition-transform"
                      >
                        <img
                          src={card.img}
                          alt={card.label}
                          className="w-full h-full object-cover object-top"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                        <div className="absolute bottom-2.5 left-2.5 right-2.5">
                          <span className="text-[8px] font-black uppercase tracking-[0.22em] text-[#E6CFA0] block">
                            {card.sub}
                          </span>
                          <span className="font-serif italic text-base text-white leading-tight block">
                            {card.label}
                          </span>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Editorial 2-Column Chapter Grid */}
                <div>
                  <span className="text-[9px] font-black uppercase tracking-[0.32em] text-white/45 block mb-3">
                    All Sections
                  </span>
                  <div className="grid grid-cols-2 gap-2.5">
                    {MENU_LINKS.map((item, idx) => (
                      <motion.button
                        key={item.label}
                        type="button"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.03 * idx, duration: 0.3 }}
                        onClick={() => handleLinkClick(item.href)}
                        className="group p-3.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 active:border-[#E6CFA0]/60 text-left flex flex-col justify-between transition-colors"
                      >
                        <div className="flex items-center justify-between w-full mb-1.5">
                          <span className="text-[9px] font-black uppercase tracking-[0.25em] text-[#E6CFA0]">
                            {item.num}
                          </span>
                          <ArrowUpRight size={12} className="text-white/35 group-hover:text-[#E6CFA0]" />
                        </div>
                        <span className="font-serif italic text-xl text-white leading-tight">
                          {item.label}
                        </span>
                        <span className="text-[9px] text-white/45 tracking-wide mt-0.5 truncate">
                          {item.sub}
                        </span>
                      </motion.button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sticky Bottom Social & Book Bar */}
              <div className="px-6 py-4 bg-black/60 border-t border-white/10 shrink-0 space-y-3">
                <div className="grid grid-cols-3 gap-2">
                  <a
                    href={STUDIO_DETAILS.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center gap-1.5 text-[9px] font-black uppercase tracking-[0.18em] text-white/90"
                  >
                    <InstagramIcon className="w-3.5 h-3.5 text-[#E6CFA0]" />
                    <span>Insta</span>
                  </a>
                  <a
                    href={STUDIO_DETAILS.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center gap-1.5 text-[9px] font-black uppercase tracking-[0.18em] text-white/90"
                  >
                    <YoutubeIcon className="w-3.5 h-3.5 text-[#E6CFA0]" />
                    <span>YouTube</span>
                  </a>
                  <a
                    href={`https://wa.me/${STUDIO_DETAILS.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center gap-1.5 text-[9px] font-black uppercase tracking-[0.18em] text-emerald-300"
                  >
                    <MessageCircle size={13} />
                    <span>WhatsApp</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => handleLinkClick('#contact')}
                  className="w-full py-3.5 rounded-full bg-[#E6CFA0] text-stone-950 text-[10px] font-black uppercase tracking-[0.3em] active:scale-[0.98] transition-transform"
                >
                  Reserve Your Wedding Date
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};

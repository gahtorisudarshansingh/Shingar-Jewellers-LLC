import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SITE_CONFIG } from '../config';
import { Language, TRANSLATIONS } from '../i18n';
import { buildWhatsAppUrl } from '../utils/showroom';
import { CloseIcon, MenuIcon, PhoneIcon, WhatsAppIcon } from './Icons';

interface HeaderProps {
  lang: Language;
  onToggleLang: (next: Language) => void;
}

export const Header: React.FC<HeaderProps> = ({ lang, onToggleLang }) => {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const t = TRANSLATIONS[lang];
  const whatsappUrl = buildWhatsAppUrl(t.goldRate.whatsappText);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const navItems = [
    { href: '#collections', label: t.nav.collections },
    { href: '#gold-rate', label: t.nav.goldRate },
    { href: '#visit', label: t.nav.visit },
    { href: '#contact', label: t.nav.contact },
  ];

  const closeDrawer = () => {
    setDrawerOpen(false);
    menuButtonRef.current?.focus();
  };

  return (
    <>
      <motion.header
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-ivory/95 text-ink border-b border-gold/35 shadow-[0_6px_28px_rgba(14,12,11,0.08)] backdrop-blur-md'
            : 'bg-gradient-to-b from-obsidian/80 via-obsidian/40 to-transparent text-ivory border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-[74px] max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-6 lg:gap-8">
          {/* Zone 1: Brand mark + Shingar JEWELLERS */}
          <a
            href="#top"
            className="group flex shrink-0 items-center gap-3 whitespace-nowrap rounded-sm py-1"
            aria-label={SITE_CONFIG.business.displayName}
          >
            <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-gold/70 bg-obsidian shadow-sm">
              <img
                src={SITE_CONFIG.images.emblem.src}
                alt={SITE_CONFIG.images.emblem.alt}
                width={40}
                height={40}
                className="h-full w-full object-cover scale-110"
              />
            </span>
            <span className="flex flex-col leading-none">
              <span
                className={`font-serif text-2xl font-semibold tracking-wide transition-colors ${
                  scrolled ? 'text-ink' : 'text-ivory'
                }`}
              >
                {lang === 'ar' ? SITE_CONFIG.business.displayNameAr : SITE_CONFIG.business.brandFirst}
              </span>
              {lang === 'en' && (
                <span
                  className={`mt-0.5 text-[10px] font-medium tracking-[0.28em] uppercase transition-colors ${
                    scrolled ? 'text-ruby' : 'text-gold-light'
                  }`}
                >
                  {SITE_CONFIG.business.brandSecond}
                </span>
              )}
            </span>
          </a>

          {/* Zone 2: Desktop nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`relative py-2 text-[0.95rem] font-normal tracking-wide whitespace-nowrap shrink-0 transition-colors after:absolute after:bottom-1 after:inset-x-0 after:h-[1.5px] after:origin-center after:scale-x-0 after:bg-gold after:transition-transform after:duration-200 hover:after:scale-x-100 ${
                  scrolled
                    ? 'text-ink hover:text-ruby'
                    : 'text-ivory/95 hover:text-gold-light'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Language toggle + Primary WhatsApp CTA + Mobile Menu */}
          <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
            {/* Optional EN | عربي toggle */}
            <div
              role="group"
              aria-label="Language"
              className={`hidden sm:inline-flex items-center rounded-full border p-0.5 text-xs ${
                scrolled
                  ? 'border-gold/45 bg-champagne/40 text-ink'
                  : 'border-gold-light/35 bg-obsidian/40 text-ivory'
              }`}
            >
              <button
                type="button"
                onClick={() => onToggleLang('en')}
                aria-pressed={lang === 'en'}
                aria-label={t.nav.switchToEnglish}
                className={`min-h-[34px] rounded-full px-2.5 font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'en'
                    ? scrolled
                      ? 'bg-obsidian text-gold-light'
                      : 'bg-gold text-obsidian font-semibold'
                    : scrolled
                      ? 'text-ink/80 hover:text-ink'
                      : 'text-ivory/85 hover:text-ivory'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onToggleLang('ar')}
                aria-pressed={lang === 'ar'}
                aria-label={t.nav.switchToArabic}
                className={`min-h-[34px] rounded-full px-2.5 font-arabic text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'ar'
                    ? scrolled
                      ? 'bg-obsidian text-gold-light'
                      : 'bg-gold text-obsidian font-semibold'
                    : scrolled
                      ? 'text-ink/80 hover:text-ink'
                      : 'text-ivory/85 hover:text-ivory'
                }`}
              >
                عربي
              </button>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex min-h-[44px] items-center gap-2 rounded-full bg-whatsapp-btn px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-whatsapp-btn-hover whitespace-nowrap shrink-0"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#A7F3C5]" />
              <span>{t.nav.whatsappCta}</span>
            </a>

            {/* Mobile menu trigger */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={t.nav.openMenu}
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors lg:hidden cursor-pointer ${
                scrolled
                  ? 'border-gold/40 text-ink hover:bg-champagne/60'
                  : 'border-gold-light/35 text-ivory hover:bg-white/10'
              }`}
            >
              <MenuIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Full-height Mobile Maroon/Obsidian Drawer */}
      {drawerOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-gradient-to-b from-obsidian via-maroon-deep to-obsidian px-6 py-6 text-ivory lg:hidden"
        >
          {/* Drawer top */}
          <div className="flex items-center justify-between border-b border-gold/25 pb-5">
            <div className="flex items-center gap-3">
              <span className="h-10 w-10 overflow-hidden rounded-full border border-gold/70 bg-obsidian">
                <img
                  src={SITE_CONFIG.images.emblem.src}
                  alt={SITE_CONFIG.images.emblem.alt}
                  width={40}
                  height={40}
                  className="h-full w-full object-cover scale-110"
                />
              </span>
              <div className="flex flex-col leading-none">
                <span className="font-serif text-2xl font-semibold text-ivory">
                  {lang === 'ar'
                    ? SITE_CONFIG.business.displayNameAr
                    : SITE_CONFIG.business.brandFirst}
                </span>
                {lang === 'en' && (
                  <span className="mt-0.5 text-[10px] tracking-[0.26em] uppercase text-gold-light">
                    {SITE_CONFIG.business.brandSecond}
                  </span>
                )}
              </div>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeDrawer}
              aria-label={t.nav.closeMenu}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 text-gold-light hover:bg-white/10 cursor-pointer"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>

          {/* Drawer nav links */}
          <nav aria-label="Mobile links" className="my-auto flex flex-col gap-3 py-6">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setDrawerOpen(false)}
                className="flex min-h-[52px] items-center justify-between border-b border-gold/15 font-serif text-3xl font-medium text-ivory transition-colors hover:text-gold-light"
              >
                <span>{item.label}</span>
                <span className="text-gold/60 text-lg" aria-hidden="true">
                  →
                </span>
              </a>
            ))}

            {/* Language switch in mobile drawer */}
            <div className="mt-4 flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onToggleLang('en')}
                aria-pressed={lang === 'en'}
                className={`min-h-[44px] flex-1 rounded-full border text-sm font-medium transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'border-gold bg-gold text-obsidian'
                    : 'border-gold/35 text-ivory/85'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onToggleLang('ar')}
                aria-pressed={lang === 'ar'}
                className={`min-h-[44px] flex-1 rounded-full border font-arabic text-base transition-colors cursor-pointer ${
                  lang === 'ar'
                    ? 'border-gold bg-gold text-obsidian'
                    : 'border-gold/35 text-ivory/85'
                }`}
              >
                العربية
              </button>
            </div>
          </nav>

          {/* Drawer bottom CTAs */}
          <div className="flex flex-col gap-3 border-t border-gold/25 pt-5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setDrawerOpen(false)}
              className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-full bg-whatsapp-btn px-5 text-base font-medium text-white transition-colors hover:bg-whatsapp-btn-hover"
            >
              <WhatsAppIcon className="h-5 w-5 text-[#A7F3C5]" />
              <span>{t.hero.ctaWhatsapp}</span>
            </a>
            <a
              href={SITE_CONFIG.contact.landlineHref}
              onClick={() => setDrawerOpen(false)}
              className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-full border border-gold/55 px-5 text-base font-medium text-gold-light transition-colors hover:bg-gold/10"
            >
              <PhoneIcon className="h-4 w-4" />
              <span dir="ltr">{SITE_CONFIG.contact.landlineDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
};

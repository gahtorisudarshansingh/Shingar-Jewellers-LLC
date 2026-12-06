import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { SITE_CONFIG } from '../config';
import { Language, TRANSLATIONS } from '../i18n';
import { buildWhatsAppUrl, ShowroomStatus } from '../utils/showroom';
import {
  MetroIcon,
  PaisleyPatternOverlay,
  PhoneIcon,
  PinIcon,
  WhatsAppIcon,
} from './Icons';
import { ImageSlot } from './ImageSlot';

interface HeroSectionProps {
  lang: Language;
  showroomStatus: ShowroomStatus;
}

const EASE: [number, number, number, number] = [0.2, 0.7, 0.2, 1];

export const HeroSection: React.FC<HeroSectionProps> = ({ lang, showroomStatus }) => {
  const prefersReducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const { scrollY } = useScroll();
  // Subtle 0.2x scroll parallax on desktop only, disabled when reduced motion is preferred
  const parallaxY = useTransform(scrollY, [0, 900], [0, 180]);
  const enableParallax = isDesktop && !prefersReducedMotion;

  const t = TRANSLATIONS[lang];
  const whatsappUrl = buildWhatsAppUrl(t.goldRate.whatsappText);

  const reveal = (stepIndex: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.7,
            delay: stepIndex * 0.12,
            ease: EASE,
          },
        };

  return (
    <section
      id="top"
      aria-label={SITE_CONFIG.business.displayName}
      className="relative flex min-h-[640px] lg:min-h-[100svh] flex-col justify-between overflow-hidden bg-obsidian text-ivory"
    >
      {/* Background photograph with desktop-only 0.2x parallax */}
      <motion.div
        style={enableParallax ? { y: parallaxY } : undefined}
        className="pointer-events-none absolute inset-0 -top-12 -bottom-24 will-change-transform"
        aria-hidden="true"
      >
        <ImageSlot
          src={SITE_CONFIG.images.hero.src}
          alt={SITE_CONFIG.images.hero.alt}
          objectPosition={SITE_CONFIG.images.hero.objectPosition}
          aspect="h-full w-full"
          priority
          width={1920}
          height={1080}
          motif="necklace"
          comingSoonLabel={t.collections.photoComingSoon}
          imgClassName="scale-[1.03]"
        />
      </motion.div>

      {/* Rich maroon & obsidian gradient scrim (55%+ effective dark-maroon veil for crisp WCAG AA readability) */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'linear-gradient(105deg, rgba(14,12,11,0.92) 0%, rgba(52,11,23,0.78) 46%, rgba(36,7,16,0.58) 76%, rgba(14,12,11,0.72) 100%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/90 via-transparent to-obsidian/55"
        aria-hidden="true"
      />

      {/* Faint repeating gold paisley pattern at 6% opacity */}
      <PaisleyPatternOverlay id="hero-paisley-pattern" />

      {/* Main hero content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-1 flex-col justify-center px-5 pt-24 pb-8 sm:px-6 sm:pt-28 sm:pb-12 lg:pt-32 lg:pb-16">
        <div className="max-w-2xl">
          <motion.p
            {...reveal(0)}
            className="mb-4 text-xs font-medium tracking-[0.28em] uppercase text-gold-light sm:mb-5 sm:text-[13px]"
          >
            {lang === 'ar' ? SITE_CONFIG.location.kickerAr : SITE_CONFIG.location.kicker}
          </motion.p>

          <motion.h1
            {...reveal(1)}
            className="font-serif text-[2.35rem] font-semibold leading-[1.08] tracking-tight text-ivory sm:text-6xl lg:text-[4.25rem] [text-wrap:balance]"
          >
            <span className="block">{t.hero.headlineLine1}</span>
            <span className="mt-1.5 block font-medium italic gold-foil-text">
              {t.hero.headlineLine2}
            </span>
          </motion.h1>

          <motion.p
            {...reveal(2)}
            className="mt-5 max-w-xl text-base font-light leading-relaxed text-ivory/90 sm:mt-6 sm:text-lg"
          >
            {t.hero.subtext}
          </motion.p>

          <motion.div
            {...reveal(3)}
            className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5"
          >
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-whatsapp-btn px-7 py-3 text-base font-medium text-white shadow-[0_10px_28px_rgba(0,0,0,0.35)] transition-colors hover:bg-whatsapp-btn-hover whitespace-nowrap shrink-0 sm:min-h-[52px]"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0 text-[#A7F3C5]" />
              <span>{t.hero.ctaWhatsapp}</span>
            </a>

            <a
              href="#visit"
              className="gold-border-gradient inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-obsidian/45 px-7 py-3 text-base font-normal text-gold-light backdrop-blur-sm transition-colors hover:bg-gold/15 hover:text-ivory whitespace-nowrap shrink-0 sm:min-h-[52px]"
            >
              <PinIcon className="h-4 w-4 shrink-0 text-gold" />
              <span>{t.hero.ctaDirections}</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Slim info strip pinned to bottom of hero (clears mobile sticky bar & desktop floating CTA) */}
      <motion.div
        {...reveal(4)}
        className="relative z-10 border-t border-gold/25 bg-obsidian/80 pb-[74px] backdrop-blur-md md:pb-0"
      >
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 divide-y divide-gold/15 px-5 sm:px-6 md:grid-cols-3 md:divide-y-0 md:divide-x md:divide-gold/20 md:pe-20 xl:pe-6">
          {/* 1. Live Asia/Dubai Open / Closed status */}
          <div className="flex min-h-[44px] items-center gap-2.5 py-2.5 text-sm text-ivory/95 md:min-h-[52px] md:py-3 md:pe-6">
            <span
              className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                showroomStatus.isOpen ? 'bg-whatsapp' : 'bg-stone-400'
              }`}
              aria-hidden="true"
            />
            <span className="font-normal tracking-wide" data-testid="dubai-open-status">
              {lang === 'ar' ? showroomStatus.statusTextAr : showroomStatus.statusTextEn}
            </span>
          </div>

          {/* 2. Metro landmark */}
          <div className="flex min-h-[44px] items-center gap-2.5 py-2.5 text-sm text-ivory/90 md:min-h-[52px] md:justify-center md:px-6 md:py-3">
            <MetroIcon className="h-4 w-4 shrink-0 text-gold" />
            <span>{t.hero.stripMetro}</span>
          </div>

          {/* 3. Direct landline */}
          <div className="flex min-h-[44px] items-center gap-2.5 py-2.5 text-sm text-ivory/95 md:min-h-[52px] md:justify-end md:py-3 md:ps-6">
            <PhoneIcon className="h-4 w-4 shrink-0 text-gold" />
            <a
              href={SITE_CONFIG.contact.landlineHref}
              className="inline-flex min-h-[44px] items-center gap-1.5 transition-colors hover:text-gold-light"
            >
              <span>{t.hero.stripCallPrefix}</span>
              <span dir="ltr" className="tabular-nums font-medium text-gold-light">
                {SITE_CONFIG.contact.landlineDisplay}
              </span>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

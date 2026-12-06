import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SITE_CONFIG } from '../config';
import { Language, TRANSLATIONS } from '../i18n';
import { buildWhatsAppUrl } from '../utils/showroom';
import {
  GoldCornerFlourish,
  KundanDivider,
  PaisleyPatternOverlay,
  WhatsAppIcon,
} from './Icons';
import { ImageSlot } from './ImageSlot';

interface BridalSpotlightSectionProps {
  lang: Language;
}

export const BridalSpotlightSection: React.FC<BridalSpotlightSectionProps> = ({
  lang,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const t = TRANSLATIONS[lang];
  const whatsappUrl = buildWhatsAppUrl(t.bridal.whatsappText);

  return (
    <section
      aria-labelledby="bridal-spotlight-heading"
      className="relative overflow-hidden bg-gradient-to-br from-maroon-deep via-maroon to-obsidian py-20 text-ivory sm:py-24 lg:py-28"
    >
      <PaisleyPatternOverlay id="bridal-paisley-pattern" />

      {/* Subtle corner flourishes */}
      <GoldCornerFlourish className="pointer-events-none absolute top-6 start-6 hidden h-14 w-14 opacity-50 lg:block" />
      <GoldCornerFlourish className="pointer-events-none absolute bottom-6 end-6 hidden h-14 w-14 rotate-180 opacity-50 lg:block" />

      <div className="relative z-10 mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:gap-16">
        {/* Left column: Bridal copy & consultation CTA */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.2, 0.7, 0.2, 1] }}
          className="lg:col-span-6"
        >
          <p className="text-xs font-medium tracking-[0.26em] uppercase text-gold-light">
            {t.bridal.eyebrow}
          </p>

          <h2
            id="bridal-spotlight-heading"
            className="mt-3 font-serif text-4xl font-semibold leading-tight text-ivory sm:text-5xl [text-wrap:balance]"
          >
            {t.bridal.heading}
          </h2>

          <motion.div
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.2, 0.7, 0.2, 1] }}
            className="mt-4 h-[1.5px] w-28 origin-left gold-foil-bg"
            aria-hidden="true"
          />

          <p className="mt-6 text-base font-light leading-relaxed text-ivory/90 sm:text-lg">
            {t.bridal.body}
          </p>

          <div className="mt-6">
            <KundanDivider className="h-5 w-36" />
          </div>

          <div className="mt-8">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-whatsapp-btn px-7 py-3 text-base font-medium text-white shadow-[0_12px_30px_rgba(0,0,0,0.35)] transition-colors hover:bg-whatsapp-btn-hover"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0 text-[#A7F3C5]" />
              <span>{t.bridal.cta}</span>
            </a>
          </div>

          <p className="mt-5 text-sm tracking-wide text-gold-light/85">
            {t.bridal.showroomNote}
          </p>
        </motion.div>

        {/* Right column: Arched-top ImageSlot with thin gold offset frame */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.2, 0.7, 0.2, 1] }}
          className="mx-auto w-full max-w-md lg:col-span-6 lg:max-w-lg"
        >
          <div className="relative p-3 sm:p-4">
            {/* Thin gold offset arch frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-t-[999px] border border-gold/60"
            />
            <div className="relative overflow-hidden rounded-t-[999px] border border-gold/40 bg-obsidian shadow-2xl">
              <ImageSlot
                src={SITE_CONFIG.images.bridalSpotlight.src}
                alt={SITE_CONFIG.images.bridalSpotlight.alt}
                objectPosition={SITE_CONFIG.images.bridalSpotlight.objectPosition}
                aspect="aspect-[4/5]"
                motif="necklace"
                width={900}
                height={1125}
                comingSoonLabel={t.collections.photoComingSoon}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

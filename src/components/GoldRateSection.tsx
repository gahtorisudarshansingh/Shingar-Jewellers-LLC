import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SITE_CONFIG } from '../config';
import { Language, TRANSLATIONS } from '../i18n';
import { buildWhatsAppUrl } from '../utils/showroom';
import { PhoneIcon, WhatsAppIcon } from './Icons';
import { ImageSlot } from './ImageSlot';
import { SectionHeading } from './SectionHeading';

interface GoldRateSectionProps {
  lang: Language;
}

export const GoldRateSection: React.FC<GoldRateSectionProps> = ({ lang }) => {
  const prefersReducedMotion = useReducedMotion();
  const t = TRANSLATIONS[lang];
  const whatsappUrl = buildWhatsAppUrl(t.goldRate.whatsappText);

  const hasRateMeta =
    SITE_CONFIG.goldRate.updatedAt.trim().length > 0 ||
    SITE_CONFIG.goldRate.note.trim().length > 0;

  return (
    <section
      id="gold-rate"
      aria-labelledby="gold-rate-heading"
      className="bg-champagne/45 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.2, 0.7, 0.2, 1] }}
          className="gold-border-gradient relative overflow-hidden rounded-sm bg-obsidian text-ivory shadow-[0_24px_60px_rgba(14,12,11,0.18)]"
        >
          {/* Soft gold-silk backdrop photograph */}
          <div
            className="pointer-events-none absolute inset-0 opacity-35"
            aria-hidden="true"
          >
            <ImageSlot
              src={SITE_CONFIG.images.goldRateBackdrop.src}
              alt={SITE_CONFIG.images.goldRateBackdrop.alt}
              objectPosition={SITE_CONFIG.images.goldRateBackdrop.objectPosition}
              aspect="h-full w-full"
              motif="coin"
              width={1400}
              height={700}
              comingSoonLabel=""
            />
          </div>

          {/* Contrast scrim over backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(120deg, rgba(14,12,11,0.92) 0%, rgba(26,22,20,0.84) 55%, rgba(36,7,16,0.78) 100%)',
            }}
          />

          {/* Subtle gold shimmer sweeping across card edge every 6s */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <div
              className="gold-shimmer-sweep absolute -inset-y-8 left-0 w-44"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(230,200,119,0.28) 50%, transparent 100%)',
              }}
            />
          </div>

          <div className="relative z-10 px-6 py-14 text-center sm:px-12 sm:py-16 lg:px-20">
            <SectionHeading
              id="gold-rate-heading"
              eyebrow={t.goldRate.eyebrow}
              title={t.goldRate.heading}
              theme="dark"
            />

            <p className="mx-auto mt-6 max-w-2xl text-base font-light leading-relaxed text-ivory/90 sm:text-lg">
              {t.goldRate.body}
            </p>

            {/* Conditional "Rate last updated" slot — hidden while empty in config */}
            {hasRateMeta && (
              <div className="mx-auto mt-6 max-w-xl border-y border-gold/25 py-3 text-sm text-gold-light">
                {SITE_CONFIG.goldRate.updatedAt && (
                  <p>
                    <span className="text-ivory/75">{t.goldRate.lastUpdatedLabel} </span>
                    <span className="font-medium">{SITE_CONFIG.goldRate.updatedAt}</span>
                  </p>
                )}
                {SITE_CONFIG.goldRate.note && (
                  <p className="mt-1 text-ivory/85">{SITE_CONFIG.goldRate.note}</p>
                )}
              </div>
            )}

            <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-full bg-whatsapp-btn px-8 py-3.5 text-base font-medium text-white shadow-lg transition-colors hover:bg-whatsapp-btn-hover sm:w-auto"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0 text-[#A7F3C5]" />
                <span>{t.goldRate.ctaWhatsapp}</span>
              </a>

              <a
                href={SITE_CONFIG.contact.landlineHref}
                className="inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-full border border-gold/60 bg-charcoal/70 px-7 py-3.5 text-base font-normal text-gold-light transition-colors hover:bg-gold/15 hover:text-ivory sm:w-auto"
              >
                <PhoneIcon className="h-4 w-4 shrink-0 text-gold" />
                <span>{t.goldRate.ctaCall}</span>
                <span dir="ltr" className="tabular-nums text-sm text-ivory/85">
                  {SITE_CONFIG.contact.landlineDisplay}
                </span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

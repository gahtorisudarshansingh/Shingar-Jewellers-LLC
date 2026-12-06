import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SITE_CONFIG } from '../config';
import { Language, TRANSLATIONS } from '../i18n';
import {
  buildGoogleMapsSearchUrl,
  buildWhatsAppUrl,
  ShowroomStatus,
} from '../utils/showroom';
import {
  ClockIcon,
  MetroIcon,
  PhoneIcon,
  PinIcon,
  WhatsAppIcon,
} from './Icons';
import { ImageSlot } from './ImageSlot';
import { SectionHeading } from './SectionHeading';

interface VisitSectionProps {
  lang: Language;
  showroomStatus: ShowroomStatus;
}

export const VisitSection: React.FC<VisitSectionProps> = ({
  lang,
  showroomStatus,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const t = TRANSLATIONS[lang];
  const mapsUrl = buildGoogleMapsSearchUrl(SITE_CONFIG.location.addressFull);
  const whatsappUrl = buildWhatsAppUrl(
    'Hello Shingar Jewellers, I plan to visit your Al Safiya Building showroom in Hor Al Anz.'
  );
  const hasMapEmbed = SITE_CONFIG.location.googleMapsPinUrl.trim().length > 0;
  const landmarks =
    lang === 'ar' ? SITE_CONFIG.location.landmarksAr : SITE_CONFIG.location.landmarks;

  return (
    <section
      id="visit"
      aria-labelledby="visit-heading"
      className="bg-ivory py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
        <SectionHeading
          id="visit-heading"
          eyebrow={t.visit.eyebrow}
          title={t.visit.heading}
        />

        <div className="mt-14 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Address, Metro & Landmarks, Hours table */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
            className="flex flex-col justify-between gap-8 lg:col-span-6"
          >
            {/* Address block */}
            <div className="border-b border-gold/25 pb-7">
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-champagne/45 text-ruby">
                  <PinIcon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-ink">
                    {t.visit.addressLabel}
                  </h3>
                  <address className="mt-2 not-italic text-base leading-relaxed text-ink/90">
                    <span dir="ltr" className="inline-block">
                      {SITE_CONFIG.location.addressFull}
                    </span>
                  </address>
                </div>
              </div>
            </div>

            {/* How to find us */}
            <div className="border-b border-gold/25 pb-7">
              <h3 className="font-serif text-2xl font-semibold text-ink">
                {t.visit.howToFindUs}
              </h3>

              <div className="mt-4 space-y-4">
                <div className="flex items-start gap-3.5">
                  <MetroIcon className="mt-1 h-5 w-5 shrink-0 text-emerald-velvet" />
                  <div className="text-base leading-relaxed text-ink/90">
                    <p className="font-medium text-ink">
                      {lang === 'ar'
                        ? SITE_CONFIG.location.nearestMetroPrimaryAr
                        : SITE_CONFIG.location.nearestMetroPrimary}
                    </p>
                    <p className="mt-1 text-sm text-ink-muted">
                      {lang === 'ar'
                        ? SITE_CONFIG.location.nearestMetroSecondaryAr
                        : SITE_CONFIG.location.nearestMetroSecondary}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-medium tracking-[0.2em] uppercase text-ruby">
                    {t.visit.landmarksLabel}
                  </p>
                  <p className="mt-2 text-base leading-relaxed text-ink-muted">
                    {landmarks.join(' · ')}
                  </p>
                </div>
              </div>
            </div>

            {/* Hours table with today's row highlighted in gold */}
            <div>
              <div className="flex items-center gap-2.5">
                <ClockIcon className="h-5 w-5 text-gold" />
                <h3 className="font-serif text-2xl font-semibold text-ink">
                  {t.visit.hoursLabel}
                </h3>
              </div>

              <div className="mt-4 overflow-hidden border border-gold/25 bg-champagne/20">
                <table className="w-full border-collapse text-start text-sm sm:text-base">
                  <tbody>
                    {SITE_CONFIG.hours.schedule.map((row) => {
                      const isToday = row.dayIndex === showroomStatus.dayIndex;
                      return (
                        <tr
                          key={row.dayIndex}
                          data-today={isToday ? 'true' : undefined}
                          className={`border-b border-gold/15 last:border-b-0 ${
                            isToday
                              ? 'bg-gold/20 font-medium text-ink'
                              : 'text-ink/85'
                          }`}
                        >
                          <td className="px-4 py-2.5">
                            <span>{lang === 'ar' ? row.dayNameAr : row.dayName}</span>
                            {isToday && (
                              <span className="ms-2 text-xs font-medium tracking-wider uppercase text-ruby">
                                · {t.visit.todayBadge}
                              </span>
                            )}
                          </td>
                          <td
                            dir="ltr"
                            className="px-4 py-2.5 text-end tabular-nums"
                          >
                            {lang === 'ar' ? row.displayAr : row.display}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <p className="mt-3 text-sm text-ink-muted">
                {lang === 'ar' ? SITE_CONFIG.hours.footnoteAr : SITE_CONFIG.hours.footnote}
              </p>
            </div>
          </motion.div>

          {/* Right column: Styled map / showroom location card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.2, 0.7, 0.2, 1] }}
            className="flex flex-col justify-between border border-gold/35 bg-charcoal text-ivory shadow-[0_20px_50px_rgba(14,12,11,0.14)] lg:col-span-6"
          >
            {hasMapEmbed ? (
              <div className="relative min-h-[340px] flex-1">
                <iframe
                  title="Shingar Jewellers showroom map"
                  src={SITE_CONFIG.location.googleMapsPinUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[340px] w-full border-0"
                />
              </div>
            ) : (
              <div className="relative flex flex-1 flex-col">
                {/* Boutique interior preview with refined showroom overlay */}
                <div className="relative overflow-hidden">
                  <ImageSlot
                    src={SITE_CONFIG.images.boutiqueInterior.src}
                    alt={SITE_CONFIG.images.boutiqueInterior.alt}
                    objectPosition={SITE_CONFIG.images.boutiqueInterior.objectPosition}
                    aspect="aspect-[16/10]"
                    motif="interior"
                    width={1200}
                    height={750}
                    comingSoonLabel={t.collections.photoComingSoon}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-transparent"
                  />
                </div>

                {/* Decorative static locator panel with gold grid lines & pin */}
                <div className="relative flex flex-1 flex-col justify-center overflow-hidden px-6 py-8 sm:px-8">
                  <svg
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.09]"
                  >
                    <defs>
                      <pattern
                        id="deira-map-grid"
                        width="40"
                        height="40"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M 40 0 L 0 0 0 40"
                          fill="none"
                          stroke="#E6C877"
                          strokeWidth="0.7"
                        />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#deira-map-grid)" />
                  </svg>

                  <div className="relative z-10 flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold bg-maroon-deep text-gold-light shadow-md">
                      <PinIcon className="h-6 w-6" />
                    </span>
                    <div>
                      <p className="text-xs font-medium tracking-[0.22em] uppercase text-gold-light">
                        {lang === 'ar'
                          ? SITE_CONFIG.location.kickerAr
                          : SITE_CONFIG.location.kicker}
                      </p>
                      <p className="mt-1 font-serif text-2xl font-semibold text-ivory">
                        Al Safiya Building
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-ivory/80">
                        {t.visit.mapCardCaption}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Action buttons: Open in Maps, Call showroom, WhatsApp us */}
            <div className="border-t border-gold/25 bg-obsidian/70 p-6 sm:p-7">
              <div className="flex flex-col gap-3">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gold-foil-bg inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-medium text-obsidian shadow-sm transition-opacity hover:opacity-95"
                >
                  <PinIcon className="h-4 w-4 shrink-0" />
                  <span>{t.visit.openInMaps}</span>
                </a>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <a
                    href={SITE_CONFIG.contact.landlineHref}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-gold/50 px-5 text-sm font-medium text-gold-light transition-colors hover:bg-gold/15 hover:text-ivory whitespace-nowrap"
                  >
                    <PhoneIcon className="h-4 w-4 shrink-0 text-gold" />
                    <span>{t.visit.callShowroom}</span>
                  </a>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-whatsapp-btn px-5 text-sm font-medium text-white transition-colors hover:bg-whatsapp-btn-hover whitespace-nowrap"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#A7F3C5]" />
                    <span>{t.visit.whatsappUs}</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

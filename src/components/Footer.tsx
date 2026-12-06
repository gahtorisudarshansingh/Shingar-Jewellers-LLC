import React from 'react';
import { SITE_CONFIG } from '../config';
import { Language, TRANSLATIONS } from '../i18n';
import { buildWhatsAppUrl, getFilledSocialLinks } from '../utils/showroom';
import { KundanDivider, SocialIcon } from './Icons';

interface FooterProps {
  lang: Language;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const socialLinks = getFilledSocialLinks(SITE_CONFIG);
  const whatsappUrl = buildWhatsAppUrl(t.goldRate.whatsappText);

  const quickLinks = [
    { href: '#collections', label: t.nav.collections },
    { href: '#gold-rate', label: t.nav.goldRate },
    { href: '#visit', label: t.nav.visit },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-maroon-deep to-obsidian text-ivory pb-24 md:pb-12">
      {/* Top gold ornament line */}
      <div className="gold-hairline h-[1.5px] w-full" aria-hidden="true" />
      <div className="flex justify-center pt-7">
        <KundanDivider className="h-5 w-44" />
      </div>

      <div className="mx-auto max-w-[1200px] px-5 pt-10 sm:px-6">
        <div className="grid grid-cols-1 gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Logo & positioning */}
          <div className="lg:col-span-4">
            <a href="#top" className="inline-flex items-center gap-3">
              <span className="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-gold/70 bg-obsidian">
                <img
                  src={SITE_CONFIG.images.emblem.src}
                  alt={SITE_CONFIG.images.emblem.alt}
                  width={44}
                  height={44}
                  loading="lazy"
                  className="h-full w-full object-cover scale-110"
                />
              </span>
              <span className="flex flex-col leading-none">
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
              </span>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/80">
              {t.footer.positioning}
            </p>

            {/* Social icons rendered ONLY when filled in config */}
            {socialLinks.length > 0 && (
              <div className="mt-5 flex items-center gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/35 text-gold-light transition-colors hover:border-gold hover:bg-gold/15"
                  >
                    <SocialIcon platform={social.platform} className="h-4 w-4" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Column 2: Quick links */}
          <div className="lg:col-span-2">
            <h2 className="font-serif text-xl font-semibold text-gold-light">
              {t.footer.quickLinksTitle}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/85">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-[36px] items-center transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="lg:col-span-3">
            <h2 className="font-serif text-xl font-semibold text-gold-light">
              {t.footer.contactTitle}
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-ivory/85">
              <p dir="ltr" className="text-start">
                {SITE_CONFIG.location.addressFull}
              </p>
              <p>
                <span className="text-ivory/65">{t.contact.landlineLabel}: </span>
                <a
                  href={SITE_CONFIG.contact.landlineHref}
                  dir="ltr"
                  className="inline-block tabular-nums text-ivory transition-colors hover:text-gold-light"
                >
                  {SITE_CONFIG.contact.landlineDisplay}
                </a>
              </p>
              <p>
                <span className="text-ivory/65">{t.nav.whatsappCta}: </span>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="inline-block tabular-nums text-ivory transition-colors hover:text-gold-light"
                >
                  {SITE_CONFIG.contact.whatsappDisplay}
                </a>
              </p>
              <p>
                <span className="text-ivory/65">{t.contact.emailLabel}: </span>
                <a
                  href={`mailto:${SITE_CONFIG.contact.emailPrimary}`}
                  dir="ltr"
                  className="inline-block text-ivory transition-colors hover:text-gold-light"
                >
                  {SITE_CONFIG.contact.emailPrimary}
                </a>
              </p>
            </div>
          </div>

          {/* Column 4: Hours */}
          <div className="lg:col-span-3">
            <h2 className="font-serif text-xl font-semibold text-gold-light">
              {t.footer.hoursTitle}
            </h2>
            <div className="mt-4 space-y-2 text-sm leading-relaxed text-ivory/85">
              <p className="tabular-nums">
                {lang === 'ar'
                  ? SITE_CONFIG.hours.summarySatThuAr
                  : SITE_CONFIG.hours.summarySatThu}
              </p>
              <p className="tabular-nums">
                {lang === 'ar'
                  ? SITE_CONFIG.hours.summaryFriAr
                  : SITE_CONFIG.hours.summaryFri}
              </p>
              <p className="pt-2 text-xs leading-relaxed text-ivory/65">
                {lang === 'ar'
                  ? SITE_CONFIG.hours.footnoteAr
                  : SITE_CONFIG.hours.footnote}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom legal & disclaimer row */}
        <div className="border-t border-gold/20 pt-6 text-xs leading-relaxed text-ivory/70">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p>{t.footer.copyright}</p>
            <p>{t.footer.illustrativeNote}</p>
          </div>
          <p className="mt-2 text-ivory/60">{t.footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
};

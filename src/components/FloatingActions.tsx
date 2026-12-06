import React from 'react';
import { SITE_CONFIG } from '../config';
import { Language, TRANSLATIONS } from '../i18n';
import { buildWhatsAppUrl } from '../utils/showroom';
import { PhoneIcon, WhatsAppIcon } from './Icons';

interface FloatingActionsProps {
  lang: Language;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const whatsappUrl = buildWhatsAppUrl(t.goldRate.whatsappText);

  return (
    <>
      {/* Desktop floating WhatsApp button (56px, 4s subtle pulse ring, hover tooltip) */}
      <div className="fixed bottom-6 end-6 z-40 hidden items-center md:flex group">
        <span
          role="tooltip"
          className="pointer-events-none me-3 whitespace-nowrap rounded-full border border-gold/40 bg-obsidian/95 px-4 py-2 text-sm font-normal text-gold-light opacity-0 shadow-lg transition-all duration-200 translate-x-2 group-hover:translate-x-0 group-hover:opacity-100 group-focus-within:translate-x-0 group-focus-within:opacity-100"
        >
          {t.floating.tooltip}
        </span>

        <div className="relative flex h-14 w-14 items-center justify-center">
          <span
            aria-hidden="true"
            className="whatsapp-pulse-ring pointer-events-none absolute inset-0 rounded-full border-2 border-whatsapp bg-whatsapp/25"
          />
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.floating.ariaLabel}
            className="relative z-10 inline-flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp-btn text-white shadow-[0_10px_28px_rgba(14,12,11,0.35)] transition-transform duration-200 hover:scale-105 hover:bg-whatsapp-btn-hover"
          >
            <WhatsAppIcon className="h-7 w-7 text-white" />
          </a>
        </div>
      </div>

      {/* Mobile sticky bottom action bar (Call + WhatsApp) with 16px safe-area padding */}
      <div
        aria-label="Quick contact actions"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/30 bg-obsidian/95 px-4 pt-2.5 pb-[max(16px,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden"
      >
        <div className="mx-auto grid max-w-[600px] grid-cols-2 gap-3">
          <a
            href={SITE_CONFIG.contact.landlineHref}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-gold/55 bg-charcoal px-4 text-sm font-medium text-gold-light transition-colors hover:bg-gold/15"
          >
            <PhoneIcon className="h-4 w-4 text-gold" />
            <span>{t.floating.mobileCall}</span>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-whatsapp-btn px-4 text-sm font-medium text-white transition-colors hover:bg-whatsapp-btn-hover"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#A7F3C5]" />
            <span>{t.floating.mobileWhatsapp}</span>
          </a>
        </div>
      </div>
    </>
  );
};

import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { CollectionItem } from '../config';
import { Language, TRANSLATIONS } from '../i18n';
import { buildCollectionWhatsAppMessage, buildWhatsAppUrl } from '../utils/showroom';
import { CloseIcon, KundanDivider, WhatsAppIcon } from './Icons';
import { ImageSlot } from './ImageSlot';

interface CollectionModalProps {
  item: CollectionItem | null;
  lang: Language;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const CollectionModal: React.FC<CollectionModalProps> = ({
  item,
  lang,
  onClose,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!item) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Move focus into the modal
    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const t = TRANSLATIONS[lang];
  const title = lang === 'ar' ? item.nameAr : item.name;
  const description = lang === 'ar' ? item.modalDescriptionAr : item.modalDescription;
  const altText = lang === 'ar' ? item.altAr : item.alt;

  const whatsappUrl = buildWhatsAppUrl(
    buildCollectionWhatsAppMessage(item.whatsappCategoryLabel)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/80 p-4 backdrop-blur-sm sm:p-6"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="collection-modal-title"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.25, ease: [0.2, 0.7, 0.2, 1] }}
        className="relative grid max-h-[92vh] w-full max-w-3xl grid-cols-1 overflow-y-auto border border-gold/40 bg-ivory text-ink shadow-2xl md:grid-cols-12"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label={t.collections.modalClose}
          className="absolute top-3 end-3 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/45 bg-obsidian/80 text-gold-light transition-colors hover:bg-obsidian cursor-pointer"
        >
          <CloseIcon className="h-5 w-5" />
        </button>

        {/* Large visual frame */}
        <div className="md:col-span-6">
          <ImageSlot
            src={item.image}
            alt={altText}
            objectPosition={item.objectPosition}
            aspect="aspect-[4/4] md:aspect-auto md:h-full"
            motif={item.motif}
            width={900}
            height={1125}
            comingSoonLabel={t.collections.photoComingSoon}
          />
        </div>

        {/* Detail content */}
        <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-ruby">
              {item.categories.map((cat) => t.collections.filters[cat]).join(' · ')}
            </p>
            <h3
              id="collection-modal-title"
              className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl"
            >
              {title}
            </h3>
            <div className="mt-3 flex flex-col gap-2">
              <div className="h-[1.5px] w-20 gold-foil-bg" aria-hidden="true" />
              <KundanDivider className="h-4 w-32" />
            </div>

            <p className="mt-5 text-base leading-relaxed text-ink/90">{description}</p>

            <div className="mt-6 border-t border-gold/25 pt-4">
              <p className="text-sm font-medium text-ink">{t.collections.priceOnRequest}</p>
              <p className="mt-1 text-sm text-ink-muted">{t.collections.modalRateNote}</p>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-full bg-whatsapp-btn px-6 py-3 text-base font-medium text-white shadow-sm transition-colors hover:bg-whatsapp-btn-hover"
            >
              <WhatsAppIcon className="h-5 w-5 text-[#A7F3C5]" />
              <span>{t.collections.modalCta}</span>
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

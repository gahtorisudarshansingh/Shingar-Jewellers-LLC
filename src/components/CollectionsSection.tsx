import React, { useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { CollectionFilter, CollectionItem, SITE_CONFIG } from '../config';
import { Language, TRANSLATIONS } from '../i18n';
import { filterCollections } from '../utils/showroom';
import { ArrowRightIcon } from './Icons';
import { ImageSlot } from './ImageSlot';
import { SectionHeading } from './SectionHeading';
import { CollectionModal } from './CollectionModal';

interface CollectionsSectionProps {
  lang: Language;
}

const FILTERS: CollectionFilter[] = [
  'all',
  'bridal',
  'everyday',
  'gifting',
  'investment',
];

export const CollectionsSection: React.FC<CollectionsSectionProps> = ({ lang }) => {
  const [activeFilter, setActiveFilter] = useState<CollectionFilter>('all');
  const [selectedItem, setSelectedItem] = useState<CollectionItem | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const t = TRANSLATIONS[lang];

  const matchingIds = useMemo(() => {
    return new Set(
      filterCollections(SITE_CONFIG.collections, activeFilter).map((item) => item.id)
    );
  }, [activeFilter]);

  const visibleItems = useMemo(() => {
    return SITE_CONFIG.collections.filter((item) => matchingIds.has(item.id));
  }, [matchingIds]);

  const handleOpenModal = (item: CollectionItem, buttonEl: HTMLButtonElement) => {
    triggerRef.current = buttonEl;
    setSelectedItem(item);
  };

  const handleCloseModal = () => {
    setSelectedItem(null);
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  };

  return (
    <section
      id="collections"
      aria-labelledby="collections-heading"
      className="bg-ivory py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
        <SectionHeading
          id="collections-heading"
          eyebrow={t.collections.eyebrow}
          title={t.collections.heading}
          subtitle={t.collections.subtitle}
        />

        {/* Interactive filter bar */}
        <div
          role="tablist"
          aria-label="Filter jewellery collections"
          className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
        >
          {FILTERS.map((filterKey) => {
            const isActive = activeFilter === filterKey;
            return (
              <button
                key={filterKey}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filterKey)}
                className={`min-h-[44px] rounded-full border px-5 text-sm font-medium tracking-wide transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'border-obsidian bg-obsidian text-gold-light shadow-sm'
                    : 'border-gold/35 bg-champagne/35 text-ink hover:border-gold hover:bg-champagne/75'
                }`}
              >
                {t.collections.filters[filterKey]}
              </button>
            );
          })}
        </div>

        {/* Responsive 3 / 2 / 1 collection grid */}
        <div
          className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
          data-testid="collections-grid"
        >
          {visibleItems.map((item, idx) => {
            const name = lang === 'ar' ? item.nameAr : item.name;
            const desc = lang === 'ar' ? item.shortDescriptionAr : item.shortDescription;
            const alt = lang === 'ar' ? item.altAr : item.alt;

            return (
              <motion.div
                key={item.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: prefersReducedMotion ? 0 : idx * 0.08,
                  ease: [0.2, 0.7, 0.2, 1],
                }}
              >
                <button
                  type="button"
                  onClick={(e) => handleOpenModal(item, e.currentTarget)}
                  aria-label={`${name} — ${t.collections.enquireHover}`}
                  className="group relative flex h-full w-full flex-col overflow-hidden border border-gold/25 bg-ivory text-start transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:shadow-[0_18px_40px_rgba(42,26,23,0.10)] cursor-pointer"
                >
                  {/* Animated gold frame draw accent on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2 z-20 border border-gold/0 transition-all duration-300 group-hover:border-gold/75"
                  />

                  {/* 4:5 ImageSlot */}
                  <div className="relative w-full overflow-hidden">
                    <ImageSlot
                      src={item.image}
                      alt={alt}
                      aspect="aspect-[4/5]"
                      objectPosition={item.objectPosition}
                      motif={item.motif}
                      width={800}
                      height={1000}
                      comingSoonLabel={t.collections.photoComingSoon}
                      imgClassName="transition-transform duration-500 ease-out group-hover:scale-105"
                    />

                    {/* Subtle dark gradient & hover WhatsApp cue */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-obsidian/85 via-obsidian/35 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-4 bottom-4 z-10 inline-flex items-center justify-center gap-2 text-sm font-medium tracking-wide text-gold-light opacity-0 translate-y-2 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                    >
                      <span>{t.collections.enquireHover}</span>
                      <ArrowRightIcon className="h-4 w-4 rtl:rotate-180" />
                    </span>
                  </div>

                  {/* Card body */}
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <h3 className="font-serif text-[1.65rem] font-semibold leading-snug text-ink transition-colors group-hover:text-ruby">
                        {name}
                      </h3>
                      <p className="mt-1.5 text-base leading-relaxed text-ink-muted">
                        {desc}
                      </p>
                    </div>
                    <p className="mt-4 border-t border-gold/20 pt-3.5 text-sm font-medium text-ink/85">
                      {t.collections.priceOnRequest}
                    </p>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>

      <CollectionModal
        item={selectedItem}
        lang={lang}
        onClose={handleCloseModal}
      />
    </section>
  );
};

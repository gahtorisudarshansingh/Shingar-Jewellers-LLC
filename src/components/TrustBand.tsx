import React from 'react';
import { SITE_CONFIG } from '../config';
import { Language, TRANSLATIONS } from '../i18n';
import {
  GoldDiamondIcon,
  TrustCoinIcon,
  TrustCrownIcon,
  TrustShieldIcon,
} from './Icons';

interface TrustBandProps {
  lang: Language;
}

export const TrustBand: React.FC<TrustBandProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const { services } = SITE_CONFIG;

  const items: Array<{ key: string; label: string; icon: React.ReactNode }> = [];

  if (services.bridalAndTraditional) {
    items.push({
      key: 'bridal',
      label: t.trust.bridalDesigns,
      icon: <TrustCrownIcon className="h-5 w-5 text-gold shrink-0" />,
    });
  }
  if (services.oldGoldExchangeAndRepairs) {
    items.push({
      key: 'exchange',
      label: t.trust.exchangeRepairs,
      icon: <GoldDiamondIcon className="h-5 w-5 text-gold shrink-0" />,
    });
  }
  if (services.dailyGoldRateEnquiry) {
    items.push({
      key: 'rate',
      label: t.trust.askRate,
      icon: <TrustCoinIcon className="h-5 w-5 text-gold shrink-0" />,
    });
  }
  if (services.dubaiCityOfGoldListed) {
    items.push({
      key: 'directory',
      label: t.trust.cityOfGold,
      icon: <TrustShieldIcon className="h-5 w-5 text-gold shrink-0" />,
    });
  }

  if (items.length === 0) return null;

  const gridColsClass =
    items.length >= 4
      ? 'sm:grid-cols-2 lg:grid-cols-4'
      : items.length === 3
        ? 'sm:grid-cols-3'
        : 'sm:grid-cols-2';

  return (
    <section
      aria-label="Showroom highlights"
      className="border-y border-gold/25 bg-champagne/55"
    >
      <div
        className={`mx-auto grid max-w-[1200px] grid-cols-1 gap-4 px-5 py-5 sm:px-6 ${gridColsClass}`}
      >
        {items.map((item) => (
          <div
            key={item.key}
            className="flex items-center gap-3 text-sm font-normal text-ink sm:justify-center sm:text-[0.95rem]"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-ivory/80">
              {item.icon}
            </span>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

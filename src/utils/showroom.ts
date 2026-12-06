import {
  CollectionFilter,
  CollectionItem,
  DayHours,
  SITE_CONFIG,
  SiteConfig,
} from '../config';

export interface ShowroomStatus {
  isOpen: boolean;
  dayIndex: number; // 0 = Sun ... 6 = Sat in Asia/Dubai
  closesLabel: string; // e.g. "11 PM"
  opensLabel: string; // e.g. "10 AM" or "3 PM"
  opensLabelAr: string; // e.g. "10 صباحاً" or "3 عصراً"
  closesLabelAr: string; // e.g. "11 مساءً"
  statusTextEn: string;
  statusTextAr: string;
}

export interface EnquiryFormFields {
  name: string;
  phone?: string;
  interest: string;
  occasion?: string;
  message?: string;
}

export interface EnquiryValidationResult {
  valid: boolean;
  errors: {
    name?: boolean;
    interest?: boolean;
  };
}

const WEEKDAY_TO_INDEX: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

function formatHour12En(hour: number): string {
  const suffix = hour >= 12 ? 'PM' : 'AM';
  const h12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${h12} ${suffix}`;
}

function formatHour12Ar(hour: number): string {
  if (hour === 15) return '3 عصراً';
  const suffix = hour >= 12 ? 'مساءً' : 'صباحاً';
  const h12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${h12} ${suffix}`;
}

/**
 * Extracts weekday index (0=Sun..6=Sat), hour (0..23), and minute (0..59)
 * in the configured timezone (Asia/Dubai).
 */
export function getDubaiTimeParts(
  date: Date,
  timeZone: string = SITE_CONFIG.hours.timezone
): { dayIndex: number; hour: number; minute: number } {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(date);
  const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Sat';
  const rawHour = Number(parts.find((p) => p.type === 'hour')?.value ?? '10');
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');

  return {
    dayIndex: WEEKDAY_TO_INDEX[weekday] ?? 6,
    hour: rawHour === 24 ? 0 : rawHour,
    minute,
  };
}

/**
 * Computes live Open/Closed showroom status in Asia/Dubai time from config schedule.
 * Sat–Thu: 10:00–23:00, Fri: 15:00–23:00.
 */
export function getShowroomStatus(
  now: Date = new Date(),
  schedule: readonly DayHours[] = SITE_CONFIG.hours.schedule,
  timeZone: string = SITE_CONFIG.hours.timezone
): ShowroomStatus {
  const { dayIndex, hour, minute } = getDubaiTimeParts(now, timeZone);
  const currentMinutes = hour * 60 + minute;

  const todayRule = schedule.find((d) => d.dayIndex === dayIndex) ?? schedule[0];
  const openMinutes = todayRule.openHour * 60 + todayRule.openMinute;
  const closeMinutes = todayRule.closeHour * 60 + todayRule.closeMinute;

  const isOpen = currentMinutes >= openMinutes && currentMinutes < closeMinutes;
  const closesLabel = formatHour12En(todayRule.closeHour);
  const closesLabelAr = formatHour12Ar(todayRule.closeHour);

  // If currently before today's opening, next open is today's opening hour.
  // If currently at or past closing, next open is tomorrow's opening hour.
  let nextOpenHour = todayRule.openHour;
  if (!isOpen && currentMinutes >= closeMinutes) {
    const tomorrowIndex = (dayIndex + 1) % 7;
    const tomorrowRule = schedule.find((d) => d.dayIndex === tomorrowIndex) ?? schedule[0];
    nextOpenHour = tomorrowRule.openHour;
  }

  const opensLabel = formatHour12En(nextOpenHour);
  const opensLabelAr = formatHour12Ar(nextOpenHour);

  return {
    isOpen,
    dayIndex,
    closesLabel,
    opensLabel,
    opensLabelAr,
    closesLabelAr,
    statusTextEn: isOpen
      ? `Open now · closes ${closesLabel}`
      : `Closed · opens at ${opensLabel}`,
    statusTextAr: isOpen
      ? `مفتوح الآن · يغلق ${closesLabelAr}`
      : `مغلق الآن · يفتح ${opensLabelAr}`,
  };
}

export function buildWhatsAppUrl(
  message: string,
  baseUrl: string = SITE_CONFIG.contact.whatsappBaseUrl
): string {
  const trimmed = message.trim();
  if (!trimmed) return baseUrl;
  return `${baseUrl}?text=${encodeURIComponent(trimmed)}`;
}

export function buildCollectionWhatsAppMessage(categoryName: string): string {
  return `Hello Shingar Jewellers, I'm interested in your ${categoryName}. Could you share today's rate and available designs?`;
}

export function validateEnquiryForm(fields: EnquiryFormFields): EnquiryValidationResult {
  const nameValid = fields.name.trim().length > 0;
  const interestValid = fields.interest.trim().length > 0;
  return {
    valid: nameValid && interestValid,
    errors: {
      name: !nameValid,
      interest: !interestValid,
    },
  };
}

export function buildEnquiryWhatsAppMessage(fields: EnquiryFormFields): string {
  const lines: string[] = [
    'Hello Shingar Jewellers,',
    `Name: ${fields.name.trim()}`,
    `Looking for: ${fields.interest.trim()}`,
  ];

  if (fields.phone && fields.phone.trim()) {
    lines.push(`Phone: ${fields.phone.trim()}`);
  }
  if (fields.occasion && fields.occasion.trim()) {
    lines.push(`Occasion / Date: ${fields.occasion.trim()}`);
  }
  if (fields.message && fields.message.trim()) {
    lines.push(`Message: ${fields.message.trim()}`);
  }

  lines.push("Could you please share today's gold rate and available designs?");
  return lines.join('\n');
}

export function buildGoogleMapsSearchUrl(
  address: string = SITE_CONFIG.location.addressFull
): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

export function filterCollections(
  items: readonly CollectionItem[],
  filter: CollectionFilter
): CollectionItem[] {
  if (filter === 'all') return [...items];
  return items.filter((item) => item.categories.includes(filter));
}

export function getFilledSocialLinks(config: SiteConfig = SITE_CONFIG): Array<{
  platform: 'instagram' | 'facebook' | 'tiktok';
  label: string;
  url: string;
}> {
  const result: Array<{
    platform: 'instagram' | 'facebook' | 'tiktok';
    label: string;
    url: string;
  }> = [];

  if (config.social.instagram.trim()) {
    result.push({
      platform: 'instagram',
      label: 'Instagram',
      url: config.social.instagram.trim(),
    });
  }
  if (config.social.facebook.trim()) {
    result.push({
      platform: 'facebook',
      label: 'Facebook',
      url: config.social.facebook.trim(),
    });
  }
  if (config.social.tiktok.trim()) {
    result.push({
      platform: 'tiktok',
      label: 'TikTok',
      url: config.social.tiktok.trim(),
    });
  }
  return result;
}

export function buildJewelryStoreJsonLd(config: SiteConfig = SITE_CONFIG) {
  const sameAs = getFilledSocialLinks(config).map((s) => s.url);

  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'JewelryStore',
    name: config.business.legalName,
    alternateName: config.business.displayName,
    description:
      'Retail gold and bridal jewellery showroom in Hor Al Anz, Deira, Dubai offering traditional designs, bridal sets, bangles, jhumkas, rings, and 24K gold coins and chains.',
    telephone: config.contact.landlineDisplay,
    email: config.contact.emailPrimary,
    image: config.images.ogShare,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${config.location.addressStreet}, Hor Al Anz, Deira`,
      addressLocality: 'Dubai',
      addressRegion: 'Dubai',
      addressCountry: 'AE',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
        opens: '10:00',
        closes: '23:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Friday'],
        opens: '15:00',
        closes: '23:00',
      },
    ],
  };

  if (config.business.domain.trim()) {
    schema.url = config.business.domain.trim();
  }
  if (sameAs.length > 0) {
    schema.sameAs = sameAs;
  }

  return schema;
}

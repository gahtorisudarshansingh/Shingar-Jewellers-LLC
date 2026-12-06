import React from 'react';
import { JewelryMotif } from '../config';

interface IconProps {
  className?: string;
}

export const WhatsAppIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.52 0 .2 5.32.2 11.86c0 2.09.55 4.13 1.59 5.93L.1 24l6.37-1.67a11.82 11.82 0 0 0 5.59 1.42h.01c6.54 0 11.86-5.32 11.86-11.86 0-3.17-1.23-6.15-3.41-8.41ZM12.07 21.75h-.01a9.84 9.84 0 0 1-5.02-1.38l-.36-.21-3.78.99 1.01-3.68-.23-.38a9.83 9.83 0 0 1-1.51-5.23c0-5.44 4.43-9.87 9.88-9.87 2.64 0 5.12 1.03 6.98 2.9a9.8 9.8 0 0 1 2.89 6.98c0 5.45-4.43 9.88-9.85 9.88Zm5.42-7.39c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.65-2.04-.17-.3-.02-.46.13-.61.13-.13.3-.35.44-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
  </svg>
);

export const PhoneIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
  </svg>
);

export const MailIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

export const PinIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export const MetroIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <rect x="5" y="3" width="14" height="14" rx="3" />
    <path d="M5 10h14" />
    <circle cx="9" cy="13.5" r="1" fill="currentColor" stroke="none" />
    <circle cx="15" cy="13.5" r="1" fill="currentColor" stroke="none" />
    <path d="m8 17-2 4" />
    <path d="m16 17 2 4" />
    <path d="M7 20h10" />
  </svg>
);

export const ClockIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <circle cx="12" cy="12" r="9.5" />
    <path d="M12 7v5l3.5 2" />
  </svg>
);

export const MenuIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M4 7h16" />
    <path d="M4 12h16" />
    <path d="M4 17h16" />
  </svg>
);

export const CloseIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

export const ArrowRightIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

export const GoldDiamondIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    aria-hidden="true"
    className={className}
  >
    <path d="M12 2 20 12 12 22 4 12 12 2Z" />
    <path d="M12 6.5 16 12 12 17.5 8 12 12 6.5Z" />
  </svg>
);

export const TrustCrownIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.55"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M3 17h18l-1.5-9-4.5 4-3-6-3 6-4.5-4L3 17Z" />
    <path d="M4 20h16" />
  </svg>
);

export const TrustShieldIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.55"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M12 3 5 6v6c0 4.5 3 7.8 7 9 4-1.2 7-4.5 7-9V6l-7-3Z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

export const TrustCoinIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.55"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="12" r="5" />
    <path d="M12 9v6" />
    <path d="M9 12h6" />
  </svg>
);

export const KundanDivider: React.FC<{ className?: string }> = ({
  className = 'w-44 h-6',
}) => (
  <svg
    viewBox="0 0 220 28"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <defs>
      <linearGradient id="kundanGoldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#B98A2E" stopOpacity="0.15" />
        <stop offset="28%" stopColor="#B98A2E" />
        <stop offset="50%" stopColor="#E6C877" />
        <stop offset="72%" stopColor="#B98A2E" />
        <stop offset="100%" stopColor="#B98A2E" stopOpacity="0.15" />
      </linearGradient>
    </defs>
    <line x1="6" y1="14" x2="84" y2="14" stroke="url(#kundanGoldGrad)" strokeWidth="1" />
    <line x1="136" y1="14" x2="214" y2="14" stroke="url(#kundanGoldGrad)" strokeWidth="1" />
    {/* Kundan lotus & paisley center */}
    <path
      d="M110 4L118 14L110 24L102 14L110 4Z"
      stroke="url(#kundanGoldGrad)"
      strokeWidth="1.25"
      fill="#C9A24B"
      fillOpacity="0.18"
    />
    <circle cx="110" cy="14" r="2.2" fill="#E6C877" />
    <path
      d="M95 14C98 10 101 10 102 14C101 18 98 18 95 14Z"
      stroke="#C9A24B"
      strokeWidth="1"
      fill="none"
    />
    <path
      d="M125 14C122 10 119 10 118 14C119 18 122 18 125 14Z"
      stroke="#C9A24B"
      strokeWidth="1"
      fill="none"
    />
    <circle cx="88" cy="14" r="1.4" fill="#C9A24B" />
    <circle cx="132" cy="14" r="1.4" fill="#C9A24B" />
  </svg>
);

export const GoldCornerFlourish: React.FC<{ className?: string }> = ({
  className = 'w-12 h-12',
}) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M4 4H56M4 4V56"
      stroke="#C9A24B"
      strokeWidth="1.25"
      strokeOpacity="0.65"
    />
    <path
      d="M11 11H36M11 11V36"
      stroke="#E6C877"
      strokeWidth="0.9"
      strokeOpacity="0.55"
    />
    <path
      d="M11 11C18 11 22 15 22 22C15 22 11 18 11 11Z"
      stroke="#C9A24B"
      strokeWidth="1"
      fill="#C9A24B"
      fillOpacity="0.16"
    />
  </svg>
);

/**
 * Faint repeating gold paisley pattern at 6% opacity for Hero & Bridal Spotlight.
 */
export const PaisleyPatternOverlay: React.FC<{ id?: string; className?: string }> = ({
  id = 'shingar-paisley-pattern',
  className = 'absolute inset-0 w-full h-full pointer-events-none opacity-[0.06]',
}) => (
  <svg className={className} aria-hidden="true">
    <defs>
      <pattern id={id} width="120" height="120" patternUnits="userSpaceOnUse">
        <path
          d="M36 22c14 0 22 12 22 26 0 18-14 34-28 34-10 0-16-8-16-16 0-10 8-14 14-14 5 0 8 3 8 7 0 4-3 6-6 6"
          fill="none"
          stroke="#E6C877"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="32" cy="40" r="2.2" fill="#E6C877" />
        <path
          d="M94 64c12 0 18 10 18 22 0 14-11 26-22 26-8 0-13-6-13-13 0-8 6-11 11-11 4 0 6 2 6 5"
          fill="none"
          stroke="#E6C877"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <path
          d="M84 18l5 7-5 7-5-7 5-7Z"
          fill="none"
          stroke="#E6C877"
          strokeWidth="1"
        />
        <circle cx="14" cy="100" r="1.6" fill="#E6C877" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill={`url(#${id})`} />
  </svg>
);

/**
 * Jewellery silhouette motifs rendered inside ImageSlot placeholder when src is empty or missing.
 */
export const JewelryMotifSvg: React.FC<{ motif: JewelryMotif; className?: string }> = ({
  motif,
  className = 'w-20 h-20',
}) => {
  switch (motif) {
    case 'necklace':
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          <path
            d="M16 18C18 42 29 54 40 54C51 54 62 42 64 18"
            stroke="#E6C877"
            strokeWidth="1.6"
          />
          <path
            d="M23 21C25 38 33 47 40 47C47 47 55 38 57 21"
            stroke="#C9A24B"
            strokeWidth="1.2"
            strokeDasharray="2 3"
          />
          <path
            d="M40 54L46 62L40 70L34 62L40 54Z"
            stroke="#E6C877"
            strokeWidth="1.5"
            fill="#C9A24B"
            fillOpacity="0.2"
          />
          <circle cx="40" cy="62" r="2" fill="#E6C877" />
        </svg>
      );
    case 'bangle':
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          <circle cx="36" cy="42" r="22" stroke="#E6C877" strokeWidth="2" />
          <circle cx="36" cy="42" r="18" stroke="#C9A24B" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="46" cy="38" r="20" stroke="#EAD9B0" strokeWidth="1.4" strokeOpacity="0.7" />
        </svg>
      );
    case 'jhumka':
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          <circle cx="40" cy="18" r="7" stroke="#E6C877" strokeWidth="1.5" />
          <path d="M40 25v6" stroke="#E6C877" strokeWidth="1.5" />
          <path
            d="M22 52C22 39 30 31 40 31C50 31 58 39 58 52H22Z"
            stroke="#E6C877"
            strokeWidth="1.6"
            fill="#C9A24B"
            fillOpacity="0.15"
          />
          <circle cx="25" cy="57" r="2" fill="#E6C877" />
          <circle cx="32.5" cy="59" r="2" fill="#E6C877" />
          <circle cx="40" cy="60" r="2" fill="#E6C877" />
          <circle cx="47.5" cy="59" r="2" fill="#E6C877" />
          <circle cx="55" cy="57" r="2" fill="#E6C877" />
        </svg>
      );
    case 'ring':
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          <circle cx="40" cy="47" r="19" stroke="#E6C877" strokeWidth="1.8" />
          <circle cx="40" cy="47" r="15" stroke="#C9A24B" strokeWidth="1" />
          <path
            d="M40 16L48 25L40 32L32 25L40 16Z"
            stroke="#E6C877"
            strokeWidth="1.5"
            fill="#C9A24B"
            fillOpacity="0.22"
          />
        </svg>
      );
    case 'chain':
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          <path
            d="M18 14C20 44 30 56 40 56C50 56 60 44 62 14"
            stroke="#E6C877"
            strokeWidth="1.6"
            strokeDasharray="4 2"
          />
          <circle cx="40" cy="62" r="7" stroke="#E6C877" strokeWidth="1.5" />
          <circle cx="40" cy="62" r="3" fill="#C9A24B" fillOpacity="0.4" />
        </svg>
      );
    case 'coin':
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          <circle cx="40" cy="40" r="24" stroke="#E6C877" strokeWidth="1.8" />
          <circle cx="40" cy="40" r="19" stroke="#C9A24B" strokeWidth="1" strokeDasharray="2 3" />
          <path
            d="M40 27L47 40L40 53L33 40L40 27Z"
            stroke="#E6C877"
            strokeWidth="1.4"
            fill="#C9A24B"
            fillOpacity="0.18"
          />
        </svg>
      );
    case 'interior':
    default:
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          <path
            d="M18 64V34C18 22 28 14 40 14C52 14 62 22 62 34V64"
            stroke="#E6C877"
            strokeWidth="1.6"
          />
          <line x1="12" y1="64" x2="68" y2="64" stroke="#C9A24B" strokeWidth="1.4" />
          <path d="M40 26L46 36L40 46L34 36L40 26Z" stroke="#E6C877" strokeWidth="1.3" />
        </svg>
      );
  }
};

export const SocialIcon: React.FC<{
  platform: 'instagram' | 'facebook' | 'tiktok';
  className?: string;
}> = ({ platform, className = 'w-5 h-5' }) => {
  if (platform === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true" className={className}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (platform === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
        <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.6V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2V10H7.5v3h2.6v8h3.4Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19.5 7.4a5.2 5.2 0 0 1-3.3-1.2V14a5.5 5.5 0 1 1-4.8-5.4v2.9a2.7 2.7 0 1 0 1.9 2.5V3h2.9a5.2 5.2 0 0 0 3.3 4.4Z" />
    </svg>
  );
};

import React, { useEffect, useState } from 'react';
import { JewelryMotif } from '../config';
import { JewelryMotifSvg } from './Icons';

export interface ImageSlotProps {
  src?: string;
  alt: string;
  aspect?: string;
  objectPosition?: string;
  motif?: JewelryMotif;
  priority?: boolean;
  width?: number;
  height?: number;
  className?: string;
  imgClassName?: string;
  comingSoonLabel?: string;
}

/**
 * Swappable media frame.
 * Renders the configured local photograph when available, and gracefully falls back
 * to a maroon-to-gold heirloom gradient with a faint inline SVG jewellery motif
 * and "Photo coming soon" caption if src is empty or fails to load.
 */
export const ImageSlot: React.FC<ImageSlotProps> = ({
  src,
  alt,
  aspect = 'aspect-[4/5]',
  objectPosition = '50% 50%',
  motif = 'necklace',
  priority = false,
  width = 800,
  height = 1000,
  className = '',
  imgClassName = '',
  comingSoonLabel = 'Photo coming soon',
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  const showPlaceholder = !src || src.trim() === '' || hasError;

  return (
    <div
      className={`relative overflow-hidden bg-obsidian ${aspect} ${className}`}
    >
      {showPlaceholder ? (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center"
          style={{
            backgroundImage:
              'linear-gradient(145deg, #2B0914 0%, #4A1123 52%, #7D5B26 100%)',
          }}
        >
          <JewelryMotifSvg motif={motif} className="w-20 h-20 opacity-45" />
          <span className="text-xs tracking-[0.2em] uppercase text-gold-light/85">
            {comingSoonLabel}
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          style={{ objectPosition }}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      )}
    </div>
  );
};

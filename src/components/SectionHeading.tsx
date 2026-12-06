import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { KundanDivider } from './Icons';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'start';
  theme?: 'light' | 'dark';
  showOrnament?: boolean;
  id?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  theme = 'light',
  showOrnament = true,
  id,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const isCentered = align === 'center';

  const headingColor = theme === 'dark' ? 'text-ivory' : 'text-ink';
  const eyebrowColor = theme === 'dark' ? 'text-gold-light' : 'text-ruby';
  const subtitleColor = theme === 'dark' ? 'text-ivory/80' : 'text-ink-muted';

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.2, 0.7, 0.2, 1] }}
      className={isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-start'}
    >
      {eyebrow && (
        <p
          className={`mb-2 text-xs font-medium tracking-[0.22em] uppercase ${eyebrowColor}`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className={`font-serif text-3xl font-semibold leading-tight sm:text-4xl lg:text-[2.75rem] [text-wrap:balance] ${headingColor}`}
      >
        {title}
      </h2>

      {/* Thin gold line drawing left-to-right on view */}
      <div
        className={`mt-4 flex items-center ${isCentered ? 'justify-center' : 'justify-start'}`}
      >
        <motion.div
          initial={prefersReducedMotion ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.2, 0.7, 0.2, 1] }}
          className={`h-[1.5px] w-24 origin-left gold-foil-bg ${isCentered ? 'w-32' : 'w-24'}`}
          aria-hidden="true"
        />
      </div>

      {showOrnament && (
        <div
          className={`mt-2 flex ${isCentered ? 'justify-center' : 'justify-start'}`}
        >
          <KundanDivider className="h-5 w-40" />
        </div>
      )}

      {subtitle && (
        <p className={`mt-4 text-base leading-relaxed sm:text-[1.0625rem] ${subtitleColor}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

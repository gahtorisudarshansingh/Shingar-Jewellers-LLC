import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SITE_CONFIG } from '../config';
import { Language, TRANSLATIONS } from '../i18n';
import {
  buildEnquiryWhatsAppMessage,
  buildWhatsAppUrl,
  validateEnquiryForm,
} from '../utils/showroom';
import {
  MailIcon,
  PhoneIcon,
  TrustShieldIcon,
  WhatsAppIcon,
} from './Icons';
import { SectionHeading } from './SectionHeading';

interface ContactSectionProps {
  lang: Language;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ lang }) => {
  const prefersReducedMotion = useReducedMotion();
  const t = TRANSLATIONS[lang];

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('');
  const [occasion, setOccasion] = useState('');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<{ name?: boolean; interest?: boolean }>({});
  const [prepared, setPrepared] = useState<{ url: string; preview: string } | null>(null);

  const launchAnchorRef = useRef<HTMLAnchorElement | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validation = validateEnquiryForm({ name, interest });
    if (!validation.valid) {
      setErrors(validation.errors);
      setPrepared(null);
      return;
    }

    setErrors({});
    const composedText = buildEnquiryWhatsAppMessage({
      name,
      phone,
      interest,
      occasion,
      message,
    });
    const url = buildWhatsAppUrl(composedText);
    setPrepared({ url, preview: composedText });

    // Open in a new tab using a real anchor element with noopener noreferrer (avoids window.open)
    window.requestAnimationFrame(() => {
      if (launchAnchorRef.current) {
        launchAnchorRef.current.href = url;
        launchAnchorRef.current.click();
      }
    });
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-champagne/40 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
        <SectionHeading
          id="contact-heading"
          eyebrow={t.contact.eyebrow}
          title={t.contact.heading}
          subtitle={t.contact.subtitle}
        />

        <div className="mt-14 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: WhatsApp enquiry form */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
            className="border border-gold/30 bg-ivory p-6 shadow-sm sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Name */}
              <div>
                <label
                  htmlFor="enquiry-name"
                  className="block text-sm font-medium text-ink"
                >
                  {t.contact.nameLabel}{' '}
                  <span className="text-ruby" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  id="enquiry-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name && e.target.value.trim()) {
                      setErrors((prev) => ({ ...prev, name: false }));
                    }
                  }}
                  aria-invalid={errors.name ? 'true' : 'false'}
                  aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
                  placeholder={t.contact.namePlaceholder}
                  className={`mt-1.5 min-h-[48px] w-full border bg-ivory px-4 text-base text-ink placeholder:text-ink-muted/65 transition-colors focus:border-gold ${
                    errors.name ? 'border-ruby' : 'border-gold/35'
                  }`}
                />
                {errors.name && (
                  <p
                    id="enquiry-name-error"
                    role="alert"
                    className="mt-1.5 text-sm font-medium text-ruby"
                  >
                    {t.contact.errorName}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Phone (optional) */}
                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-sm font-medium text-ink"
                  >
                    {t.contact.phoneLabel}
                  </label>
                  <input
                    id="enquiry-phone"
                    name="phone"
                    type="tel"
                    dir="ltr"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.contact.phonePlaceholder}
                    className="mt-1.5 min-h-[48px] w-full border border-gold/35 bg-ivory px-4 text-base text-ink placeholder:text-ink-muted/65 transition-colors focus:border-gold"
                  />
                </div>

                {/* I'm looking for */}
                <div>
                  <label
                    htmlFor="enquiry-interest"
                    className="block text-sm font-medium text-ink"
                  >
                    {t.contact.interestLabel}{' '}
                    <span className="text-ruby" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <select
                    id="enquiry-interest"
                    name="interest"
                    required
                    value={interest}
                    onChange={(e) => {
                      setInterest(e.target.value);
                      if (errors.interest && e.target.value.trim()) {
                        setErrors((prev) => ({ ...prev, interest: false }));
                      }
                    }}
                    aria-invalid={errors.interest ? 'true' : 'false'}
                    aria-describedby={
                      errors.interest ? 'enquiry-interest-error' : undefined
                    }
                    className={`mt-1.5 min-h-[48px] w-full border bg-ivory px-4 text-base text-ink transition-colors focus:border-gold ${
                      errors.interest ? 'border-ruby' : 'border-gold/35'
                    }`}
                  >
                    <option value="">{t.contact.interestPlaceholder}</option>
                    {t.contact.interestOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.interest && (
                    <p
                      id="enquiry-interest-error"
                      role="alert"
                      className="mt-1.5 text-sm font-medium text-ruby"
                    >
                      {t.contact.errorInterest}
                    </p>
                  )}
                </div>
              </div>

              {/* Occasion / date (optional) */}
              <div>
                <label
                  htmlFor="enquiry-occasion"
                  className="block text-sm font-medium text-ink"
                >
                  {t.contact.occasionLabel}
                </label>
                <input
                  id="enquiry-occasion"
                  name="occasion"
                  type="text"
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  placeholder={t.contact.occasionPlaceholder}
                  className="mt-1.5 min-h-[48px] w-full border border-gold/35 bg-ivory px-4 text-base text-ink placeholder:text-ink-muted/65 transition-colors focus:border-gold"
                />
              </div>

              {/* Message (optional) */}
              <div>
                <label
                  htmlFor="enquiry-message"
                  className="block text-sm font-medium text-ink"
                >
                  {t.contact.messageLabel}
                </label>
                <textarea
                  id="enquiry-message"
                  name="message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.contact.messagePlaceholder}
                  className="mt-1.5 w-full border border-gold/35 bg-ivory px-4 py-3 text-base text-ink placeholder:text-ink-muted/65 transition-colors focus:border-gold"
                />
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-whatsapp-btn px-7 py-3 text-base font-medium text-white shadow-sm transition-colors hover:bg-whatsapp-btn-hover cursor-pointer"
              >
                <WhatsAppIcon className="h-5 w-5 text-[#A7F3C5]" />
                <span>{t.contact.submitCta}</span>
              </button>

              {/* Hidden anchor for new-tab launch without window.open */}
              <a
                ref={launchAnchorRef}
                href={SITE_CONFIG.contact.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sr-only"
                tabIndex={-1}
                aria-hidden="true"
              >
                WhatsApp launch
              </a>

              {/* Prepared message confirmation & direct link */}
              {prepared && (
                <div
                  role="status"
                  aria-live="polite"
                  data-testid="whatsapp-ready-box"
                  className="mt-4 border border-gold/45 bg-champagne/45 p-4 text-ink"
                >
                  <p className="text-sm font-medium text-ink">
                    {t.contact.readyHeading}
                  </p>
                  <pre className="mt-2 whitespace-pre-wrap font-sans text-sm leading-relaxed text-ink-muted">
                    {prepared.preview}
                  </pre>
                  <a
                    href={prepared.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-obsidian px-5 py-2 text-sm font-medium text-gold-light transition-colors hover:bg-charcoal"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-whatsapp" />
                    <span>{t.contact.readyOpenLink}</span>
                  </a>
                </div>
              )}
            </form>
          </motion.div>

          {/* Right column: Direct contacts card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.2, 0.7, 0.2, 1] }}
            className="border border-gold/35 bg-charcoal p-7 text-ivory shadow-lg sm:p-8 lg:col-span-5"
          >
            <h3 className="font-serif text-3xl font-semibold text-ivory">
              {t.contact.directHeading}
            </h3>
            <div className="mt-3 h-[1.5px] w-20 gold-foil-bg" aria-hidden="true" />

            <dl className="mt-7 space-y-6">
              <div className="flex items-start gap-4 border-b border-gold/15 pb-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-obsidian text-gold-light">
                  <WhatsAppIcon className="h-5 w-5 text-whatsapp" />
                </span>
                <div>
                  <dt className="text-xs font-medium tracking-[0.2em] uppercase text-gold-light/85">
                    {t.contact.whatsappLabel}
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={buildWhatsAppUrl(t.goldRate.whatsappText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      className="inline-block text-lg font-medium tabular-nums text-ivory transition-colors hover:text-gold-light"
                    >
                      {SITE_CONFIG.contact.whatsappDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4 border-b border-gold/15 pb-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-obsidian text-gold-light">
                  <PhoneIcon className="h-5 w-5 text-gold" />
                </span>
                <div>
                  <dt className="text-xs font-medium tracking-[0.2em] uppercase text-gold-light/85">
                    {t.contact.landlineLabel}
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={SITE_CONFIG.contact.landlineHref}
                      dir="ltr"
                      className="inline-block text-lg font-medium tabular-nums text-ivory transition-colors hover:text-gold-light"
                    >
                      {SITE_CONFIG.contact.landlineDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4 border-b border-gold/15 pb-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-obsidian text-gold-light">
                  <MailIcon className="h-5 w-5 text-gold" />
                </span>
                <div>
                  <dt className="text-xs font-medium tracking-[0.2em] uppercase text-gold-light/85">
                    {t.contact.emailLabel}
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${SITE_CONFIG.contact.emailPrimary}`}
                      dir="ltr"
                      className="inline-block break-all text-lg font-normal text-ivory transition-colors hover:text-gold-light"
                    >
                      {SITE_CONFIG.contact.emailPrimary}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            {/* Verified directory trust line */}
            <div className="mt-7 flex items-start gap-3 bg-obsidian/55 p-4 border border-gold/20">
              <TrustShieldIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              <p className="text-sm leading-relaxed text-ivory/85">
                {t.contact.trustCaption}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

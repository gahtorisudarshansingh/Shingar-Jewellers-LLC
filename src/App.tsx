import { useEffect, useState } from 'react';
import { SITE_CONFIG } from './config';
import { Language, TRANSLATIONS } from './i18n';
import { buildJewelryStoreJsonLd, getShowroomStatus, ShowroomStatus } from './utils/showroom';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TrustBand } from './components/TrustBand';
import { CollectionsSection } from './components/CollectionsSection';
import { BridalSpotlightSection } from './components/BridalSpotlightSection';
import { GoldRateSection } from './components/GoldRateSection';
import { VisitSection } from './components/VisitSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [showroomStatus, setShowroomStatus] = useState<ShowroomStatus>(() =>
    getShowroomStatus(new Date())
  );

  // Refresh live Asia/Dubai showroom open/closed status every minute
  useEffect(() => {
    const updateStatus = () => setShowroomStatus(getShowroomStatus(new Date()));
    updateStatus();
    const intervalId = window.setInterval(updateStatus, 60_000);
    return () => window.clearInterval(intervalId);
  }, []);

  // Sync HTML lang & dir attributes when toggling EN | عربي
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  // Keep JSON-LD synced with SITE_CONFIG (so editing src/config.ts updates structured data automatically)
  useEffect(() => {
    const scriptEl = document.getElementById('shingar-jsonld');
    if (scriptEl) {
      scriptEl.textContent = JSON.stringify(buildJewelryStoreJsonLd(SITE_CONFIG));
    }
  }, []);

  const t = TRANSLATIONS[lang];

  return (
    <div className="min-h-screen bg-ivory text-ink">
      <a href="#main-content" className="skip-link">
        {t.skipToContent}
      </a>

      <Header lang={lang} onToggleLang={setLang} />

      <main id="main-content" tabIndex={-1}>
        <HeroSection lang={lang} showroomStatus={showroomStatus} />
        <TrustBand lang={lang} />
        <CollectionsSection lang={lang} />
        <BridalSpotlightSection lang={lang} />
        <GoldRateSection lang={lang} />
        <VisitSection lang={lang} showroomStatus={showroomStatus} />
        <ContactSection lang={lang} />
      </main>

      <Footer lang={lang} />
      <FloatingActions lang={lang} />
    </div>
  );
}

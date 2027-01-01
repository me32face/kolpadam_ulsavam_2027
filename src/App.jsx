import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import AboutInvitation from './components/AboutInvitation.jsx';
import Schedule from './components/Schedule.jsx';
import Donors from './components/Donors.jsx';
import OfferingsStrip from './components/OfferingsStrip.jsx';
import RitualsAndNotices from './components/RitualsAndNotices.jsx';
import PondRenovation from './components/PondRenovation.jsx';
import Sponsors from './components/Sponsors.jsx';
import NoticeGallery from './components/NoticeGallery.jsx';
import Footer from './components/Footer.jsx';
import MobileBottomNav from './components/MobileBottomNav.jsx';
import ScrollProgressAndTop from './components/ScrollProgressAndTop.jsx';
import PetalShower from './components/PetalShower.jsx';
import { useScrollReveal } from './hooks/useReveal.js';

export default function App() {
  const [lang, setLang] = useState('ml');
  const [largeText, setLargeText] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  const [petalBurst, setPetalBurst] = useState(0);

  useScrollReveal();

  useEffect(() => {
    document.documentElement.classList.toggle('large-text', largeText);
  }, [largeText]);

  return (
    <>
      <Analytics />
      <ScrollProgressAndTop />
      <PetalShower
        key={petalBurst}
        active={petalBurst > 0}
        lang={lang}
        onDone={() => setPetalBurst(0)}
      />
      <Navbar
        lang={lang}
        setLang={setLang}
        largeText={largeText}
        setLargeText={setLargeText}
      />
      <main>
        <Hero
          lang={lang}
          onOpenImage={setLightbox}
          onOfferFlowers={() => setPetalBurst((c) => c + 1)}
        />
        <div className="kasavu-divider kasavu-animated" aria-hidden="true" />
        <div className="reveal"><AboutInvitation lang={lang} /></div>
        <Schedule lang={lang} />
        <div className="reveal"><Donors lang={lang} /></div>
        <div className="reveal"><OfferingsStrip lang={lang} /></div>
        <div className="reveal"><RitualsAndNotices lang={lang} /></div>
        <div className="reveal"><PondRenovation lang={lang} /></div>
        <div className="reveal"><Sponsors lang={lang} /></div>
        <div className="reveal"><NoticeGallery lang={lang} /></div>
      </main>
      <Footer lang={lang} />
      <MobileBottomNav lang={lang} />

      {lightbox && (
        <div
          className="lightbox-backdrop"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
        >
          <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setLightbox(null)}
              aria-label="Close preview"
            >
              <X size={20} />
            </button>
            <img src={lightbox.src} alt={lightbox.title} />
          </div>
        </div>
      )}
    </>
  );
}

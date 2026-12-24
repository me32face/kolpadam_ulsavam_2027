import { useEffect, useState } from 'react';
import { Calendar, Flower2, HeartHandshake, MapPin, Sparkles } from 'lucide-react';
import { festivalData } from '../data/festivalData.js';

function HangingLamp({ className = '' }) {
  return (
    <svg
      className={`lamp-svg ${className}`}
      viewBox="0 0 100 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Brass Chain */}
      <line x1="50" y1="0" x2="50" y2="112" stroke="#F5D061" strokeWidth="3" strokeDasharray="6 4" />
      <circle cx="50" cy="116" r="6" fill="#D4AF37" stroke="#FFF3C4" strokeWidth="1.5" />
      {/* Lamp Body */}
      <path d="M20 142 C24 166, 76 166, 80 142 Z" fill="url(#brassGrad)" stroke="#FFF3C4" strokeWidth="1" />
      <rect x="44" y="162" width="12" height="22" rx="3" fill="#B8860B" />
      <ellipse cx="50" cy="186" rx="18" ry="5" fill="url(#brassGrad)" />
      {/* Glowing Flames */}
      <g className="flame">
        <ellipse cx="24" cy="134" rx="4.5" ry="9" fill="#FF9D00" />
        <ellipse cx="24" cy="136" rx="2.2" ry="5" fill="#FFF7B2" />
      </g>
      <g className="flame" style={{ animationDelay: '-0.5s' }}>
        <ellipse cx="50" cy="130" rx="5.5" ry="12" fill="#FF8C00" />
        <ellipse cx="50" cy="133" rx="2.8" ry="6.5" fill="#FFFBE0" />
      </g>
      <g className="flame" style={{ animationDelay: '-1s' }}>
        <ellipse cx="76" cy="134" rx="4.5" ry="9" fill="#FF9D00" />
        <ellipse cx="76" cy="136" rx="2.2" ry="5" fill="#FFF7B2" />
      </g>
      {/* Ambient Halo */}
      <circle cx="50" cy="134" r="34" fill="url(#glowGrad)" opacity="0.45" />
      <defs>
        <linearGradient id="brassGrad" x1="20" y1="142" x2="80" y2="165" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFF0A8" />
          <stop offset="0.5" stopColor="#D4AF37" />
          <stop offset="1" stopColor="#8A640D" />
        </linearGradient>
        <radialGradient id="glowGrad">
          <stop stopColor="#FFD766" />
          <stop offset="1" stopColor="#FFD766" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

function getTimeLeft(targetIso) {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return null;
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function Hero({ lang, onOpenImage, onOfferFlowers }) {
  const isMl = lang === 'ml';
  const [timeLeft, setTimeLeft] = useState(() =>
    getTimeLeft(festivalData.festival.targetIsoDate)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft(festivalData.festival.targetIsoDate));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const highlights = isMl
    ? festivalData.festival.highlightsMl
    : festivalData.festival.highlightsEn;

  return (
    <section id="top" className="hero">
      <div className="hero-mandala" aria-hidden="true">
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="100" cy="100" r="94" stroke="#F5D061" strokeWidth="0.6" strokeDasharray="4 4" />
          <circle cx="100" cy="100" r="76" stroke="#F5D061" strokeWidth="0.8" />
          <circle cx="100" cy="100" r="56" stroke="#F5D061" strokeWidth="0.6" strokeDasharray="3 3" />
          {Array.from({ length: 16 }, (_, i) => (
            <ellipse
              key={i}
              cx="100"
              cy="32"
              rx="10"
              ry="24"
              stroke="#F5D061"
              strokeWidth="0.7"
              transform={`rotate(${i * 22.5} 100 100)`}
            />
          ))}
        </svg>
      </div>

      <div className="hero-lamps">
        <HangingLamp />
        <HangingLamp className="lamp-right" />
      </div>

      <div className="hero-embers" aria-hidden="true">
        <span className="ember e1" />
        <span className="ember e2" />
        <span className="ember e3" />
        <span className="ember e4" />
        <span className="ember e5" />
        <span className="ember e6" />
        <span className="ember e7" />
        <span className="ember e8" />
      </div>

      <div className="container hero-grid">
        <div>
          <div className="hero-mantra">
            <Sparkles size={15} />
            <span>{isMl ? festivalData.temple.mantraMl : festivalData.temple.mantraEn}</span>
          </div>

          <h2 className="hero-temple">
            {isMl ? festivalData.temple.nameMl : festivalData.temple.nameEn}
          </h2>

          <p className="hero-meta">
            <MapPin size={14} style={{ verticalAlign: '-2px', marginRight: '4px' }} />
            {isMl
              ? `${festivalData.temple.trustRegMl} | ${festivalData.temple.locationMl}`
              : `${festivalData.temple.trustRegEn} | ${festivalData.temple.locationEn}`}
          </p>

          <p className="hero-subtitle">
            {isMl ? festivalData.festival.subtitleMl : festivalData.festival.subtitleEn}
          </p>
          <h1 className="hero-title">
            {isMl ? festivalData.festival.titleMl : festivalData.festival.titleEn}
          </h1>

          <div className="hero-dates">
            <div className="date-badges" aria-label="Festival dates 15, 16, 17 January 2027">
              <div className="date-box">15</div>
              <div className="date-box">16</div>
              <div className="date-box">17</div>
            </div>
            <div className="date-info">
              <strong>
                {isMl ? festivalData.festival.datesMl : festivalData.festival.datesEn}
              </strong>
              <span>
                {isMl
                  ? festivalData.festival.malayalamEraMl
                  : festivalData.festival.malayalamEraEn}
              </span>
            </div>
          </div>

          {timeLeft && (
            <div className="countdown" aria-label="Festival Countdown">
              <div className="countdown-box">
                <span className="countdown-num">{String(timeLeft.days).padStart(2, '0')}</span>
                <span className="countdown-label">{isMl ? 'ദിവസം' : 'Days'}</span>
              </div>
              <div className="countdown-box">
                <span className="countdown-num">{String(timeLeft.hours).padStart(2, '0')}</span>
                <span className="countdown-label">{isMl ? 'മണിക്കൂർ' : 'Hours'}</span>
              </div>
              <div className="countdown-box">
                <span className="countdown-num">{String(timeLeft.minutes).padStart(2, '0')}</span>
                <span className="countdown-label">{isMl ? 'മിനിറ്റ്' : 'Mins'}</span>
              </div>
              <div className="countdown-box">
                <span className="countdown-num">{String(timeLeft.seconds).padStart(2, '0')}</span>
                <span className="countdown-label">{isMl ? 'സെക്കൻഡ്' : 'Secs'}</span>
              </div>
            </div>
          )}

          <div className="hero-cta">
            <a href="#schedule" className="btn btn-gold">
              <Calendar size={18} />
              <span>{isMl ? 'പരിപാടികൾ കാണുക' : 'View Schedule'}</span>
            </a>
            <a href="#pond" className="btn btn-outline-gold">
              <HeartHandshake size={18} />
              <span>{isMl ? 'തീർത്ഥക്കുളം നവീകരണം' : 'Support Pond Renovation'}</span>
            </a>
            <button
              type="button"
              className="btn btn-petal"
              onClick={onOfferFlowers}
            >
              <Flower2 size={18} />
              <span>{isMl ? 'പുഷ്പാർച്ചന' : 'Offer Flowers'}</span>
            </button>
          </div>
        </div>

        <div className="hero-poster-wrap">
          <div className="poster-frame">
            <img
              src="/images/notice-page-1.jpg"
              alt={isMl ? 'മകരഭരണി മഹോത്സവം 2027 പോസ്റ്റർ' : 'Makarabharani Mahotsavam 2027 Poster'}
              onClick={() =>
                onOpenImage({
                  src: '/images/notice-page-1.jpg',
                  title: isMl
                    ? 'മഹോത്സവ പോസ്റ്റർ (പേജ് 1)'
                    : 'Festival Cover Poster (Page 1)',
                })
              }
            />
          </div>
        </div>
      </div>

      <div className="highlights-strip" aria-label="Festival highlights">
        <div className="marquee-track">
          {[...highlights, ...highlights].map((item, idx) => (
            <span className="marquee-item" key={`${item}-${idx}`}>
              {item}
              <span className="marquee-dot">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

import { MapPin, Phone } from 'lucide-react';
import { festivalData } from '../data/festivalData.js';

export default function Sponsors({ lang }) {
  const isMl = lang === 'ml';

  return (
    <section id="sponsors" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker">{isMl ? 'നമ്മുടെ സ്പോൺസർമാർ' : 'Our Well-Wishers'}</div>
          <h2 className="section-title">
            {isMl ? 'മഹോത്സവ സ്പോൺസർമാർ' : 'Festival Sponsors & Partners'}
          </h2>
          <div className="title-ornament" />
        </div>

        <div className="sponsors-grid">
          {festivalData.sponsors.map((sp, idx) => (
            <article
              key={sp.name}
              style={{ borderTopColor: sp.accent, '--stagger': idx }}
              className="sponsor-card reveal-item"
            >
              <h4>{isMl ? sp.name : sp.nameEn || sp.name}</h4>
              <div className="sponsor-tagline">{sp.tagline}</div>
              <p className="sponsor-services">{sp.services}</p>
              <div className="sponsor-location">
                <MapPin size={13} style={{ verticalAlign: '-2px', marginRight: '4px' }} />
                {isMl ? sp.location : sp.locationEn || sp.location}
              </div>
              <div className="phone-pill-list" style={{ marginTop: '0.4rem' }}>
                {sp.phones.map((num) => (
                  <a
                    key={num}
                    href={`tel:${num}`}
                    className="phone-pill"
                    style={{
                      background: 'rgba(74, 8, 8, 0.08)',
                      color: 'var(--crimson)',
                      borderColor: 'rgba(74, 8, 8, 0.25)',
                    }}
                  >
                    <Phone size={13} />
                    <span>{num}</span>
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

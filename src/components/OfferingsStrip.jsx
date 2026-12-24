import { Award, Flower2, Sparkles } from 'lucide-react';
import { festivalData } from '../data/festivalData.js';

export default function OfferingsStrip({ lang }) {
  const isMl = lang === 'ml';

  return (
    <section className="section section-offerings">
      <div className="container">
        <div className="offerings-stack">
          <div className="offering-banner-row reveal-item">
            <div className="offering-icon-badge" aria-hidden="true">
              <Flower2 size={22} />
            </div>
            <div className="offering-banner-text">
              <span className="offering-banner-label">
                {isMl
                  ? festivalData.specialOfferings.flowerMl
                  : festivalData.specialOfferings.flowerEn}
              </span>
              <strong className="offering-banner-value">
                {isMl
                  ? festivalData.specialOfferings.flowerDonor
                  : festivalData.specialOfferings.flowerDonorEn}
              </strong>
            </div>
          </div>

          <div className="offering-card offering-card-wide reveal-item" style={{ '--stagger': 1 }}>
            <h4>
              <Sparkles size={18} />
              <span>
                {isMl
                  ? festivalData.specialOfferings.jeevathaMl
                  : festivalData.specialOfferings.jeevathaEn}
              </span>
            </h4>
            <ul className="offering-list-grid">
              {(isMl
                ? festivalData.specialOfferings.jeevathaDonors
                : festivalData.specialOfferings.jeevathaDonorsEn
              ).map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>

          <div className="gold-locket-banner reveal-item" style={{ marginTop: 0, '--stagger': 2 }}>
            <Award size={26} style={{ flexShrink: 0 }} />
            <span>
              {isMl
                ? festivalData.specialOfferings.goldLocketMl
                : festivalData.specialOfferings.goldLocketEn}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Phone, Users } from 'lucide-react';
import { festivalData } from '../data/festivalData.js';
import NilavilakkuInteractive from './NilavilakkuInteractive.jsx';

export default function AboutInvitation({ lang }) {
  const isMl = lang === 'ml';

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker">{isMl ? 'ക്ഷണപത്രിക' : 'Invitation'}</div>
          <h2 className="section-title">
            {isMl ? 'തിരുവുത്സവ സ്വാഗതവും സന്ദേശവും' : 'Festival Significance & Welcome'}
          </h2>
          <div className="title-ornament" />
        </div>

        <div className="slokam-card reveal-item">
          <NilavilakkuInteractive lang={lang} />
          <div className="slokam-invocation">‘{festivalData.slokam.invocationMl}’</div>
          {festivalData.slokam.linesMl.map((line) => (
            <p className="slokam-line" key={line}>
              {line}
            </p>
          ))}
          {!isMl && <p className="slokam-meaning">{festivalData.slokam.meaningEn}</p>}
        </div>

        <div className="invitation-grid">
          <div className="invitation-card reveal-item">
            <h3 style={{ color: 'var(--crimson)', marginBottom: '0.8rem' }}>
              {isMl ? festivalData.invitation.greetingMl : festivalData.invitation.greetingEn}
            </h3>
            {(isMl
              ? festivalData.invitation.paragraphsMl
              : festivalData.invitation.paragraphsEn
            ).map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <aside className="committee-card reveal-item">
            <h3>
              <Users size={20} />
              <span>{isMl ? 'ഉത്സവ കമ്മിറ്റി' : 'Festival Committee'}</span>
            </h3>

            <div className="committee-row">
              <span>{isMl ? 'കൺവീനർ' : 'Convener'}</span>
              <strong>
                {isMl ? festivalData.committee.convenerMl : festivalData.committee.convenerEn}
              </strong>
            </div>

            <div className="committee-row">
              <span>{isMl ? 'ഖജാൻജി' : 'Treasurer'}</span>
              <strong>
                {isMl ? festivalData.committee.treasurerMl : festivalData.committee.treasurerEn}
              </strong>
            </div>

            <div className="committee-row">
              <span>{isMl ? 'ക്ഷേത്ര സെക്രട്ടറി' : 'Kshethram Secretary'}</span>
              <a
                href={`tel:${festivalData.committee.secretaryPhoneHref}`}
                className="phone-pill"
                style={{ padding: '0.3rem 0.72rem', fontSize: '0.84rem' }}
              >
                <Phone size={13} />
                <span>{festivalData.committee.secretaryPhone}</span>
              </a>
            </div>

            <div style={{ marginTop: '1.2rem' }}>
              <span style={{ fontSize: '0.85rem', color: 'rgba(255,248,234,0.8)' }}>
                {isMl ? 'ക്ഷേത്ര ഫോൺ നമ്പറുകൾ' : 'Temple Contact Numbers'}
              </span>
              <div className="phone-pill-list">
                {festivalData.temple.phones.map((num) => (
                  <a key={num} href={`tel:${num}`} className="phone-pill">
                    <Phone size={14} />
                    <span>{num}</span>
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

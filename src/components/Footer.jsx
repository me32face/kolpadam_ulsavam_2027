import { MapPin, Phone } from 'lucide-react';
import { festivalData } from '../data/festivalData.js';

export default function Footer({ lang }) {
  const isMl = lang === 'ml';

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h4>{isMl ? festivalData.temple.nameMl : festivalData.temple.nameEn}</h4>
            <p style={{ margin: '0 0 0.5rem', fontSize: '0.9rem' }}>
              {isMl ? festivalData.temple.trustRegMl : festivalData.temple.trustRegEn}
            </p>
            <p style={{ margin: 0, fontSize: '0.9rem' }}>
              <MapPin size={14} style={{ verticalAlign: '-2px', marginRight: '4px' }} />
              {isMl ? festivalData.temple.locationMl : festivalData.temple.locationEn}
            </p>
          </div>

          <div>
            <h4>{isMl ? 'പ്രധാന വിഭാഗങ്ങൾ' : 'Quick Links'}</h4>
            <ul className="footer-links">
              <li><a href="#about">{isMl ? 'ആമുഖം' : 'About & Invitation'}</a></li>
              <li><a href="#schedule">{isMl ? 'മൂന്ന് ദിവസത്തെ പരിപാടികൾ' : 'Festival Schedule'}</a></li>
              <li><a href="#donors">{isMl ? 'സംഭാവനകൾ' : 'Donors List'}</a></li>
              <li><a href="#pond">{isMl ? 'പുണ്യതീർത്ഥക്കുളം നവീകരണം' : 'Pond Renovation Appeal'}</a></li>
            </ul>
          </div>

          <div>
            <h4>{isMl ? 'ബന്ധപ്പെടുക' : 'Contact'}</h4>
            <ul className="footer-links">
              <li style={{ gridColumn: '1 / -1' }}>
                <a href={`tel:${festivalData.committee.secretaryPhoneHref}`}>
                  <Phone size={13} style={{ verticalAlign: '-2px', marginRight: '6px' }} />
                  {festivalData.committee.secretaryPhone} ({isMl ? 'ക്ഷേത്ര സെക്രട്ടറി' : 'Kshethram Secretary'})
                </a>
              </li>
              {festivalData.temple.phones.map((p) => (
                <li key={p}>
                  <a href={`tel:${p}`}>
                    <Phone size={13} style={{ verticalAlign: '-2px', marginRight: '6px' }} />
                    {p}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          © 2027 {isMl ? festivalData.temple.nameMl : festivalData.temple.nameEn} ·{' '}
          {isMl ? 'ഓം ഭദ്രകാളിയേ നമഃ' : 'Om Bhadrakaliye Namah'}
        </div>
      </div>
    </footer>
  );
}

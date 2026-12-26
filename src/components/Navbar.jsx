import { useEffect, useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { festivalData } from '../data/festivalData.js';

export default function Navbar({ lang, setLang, largeText, setLargeText }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isMl = lang === 'ml';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#about', label: isMl ? 'ആമുഖം' : 'About' },
    { href: '#schedule', label: isMl ? 'പരിപാടികൾ' : 'Schedule' },
    { href: '#donors', label: isMl ? 'സംഭാവനകൾ' : 'Donors' },
    { href: '#rituals', label: isMl ? 'അറിയിപ്പുകൾ' : 'Notices' },
    { href: '#pond', label: isMl ? 'തീർത്ഥക്കുളം' : 'Pond Appeal' },
    { href: '#gallery', label: isMl ? 'നോട്ടീസ്' : 'Notice' },
  ];

  return (
    <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a href="#top" className="brand" onClick={() => setMenuOpen(false)}>
          <div className="brand-om" aria-hidden="true">ॐ</div>
          <div className="brand-text">
            <span className="brand-title">
              {isMl ? festivalData.temple.nameMl : festivalData.temple.nameEn}
            </span>
            <span className="brand-sub">
              {isMl ? 'മകരഭരണി മഹോത്സവം 2027' : 'Makarabharani Mahotsavam 2027'}
            </span>
          </div>
        </a>

        <nav>
          <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {links.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => setMenuOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className={`text-size-toggle ${largeText ? 'active' : ''}`}
            onClick={() => setLargeText((prev) => !prev)}
            aria-pressed={largeText}
            aria-label={isMl ? 'വലിയ അക്ഷരം' : 'Toggle large text'}
            title={isMl ? 'വലിയ അക്ഷരം (A+)' : 'Large text (A+)'}
          >
            <span>{largeText ? 'A-' : 'A+'}</span>
          </button>
          <button
            type="button"
            className="lang-toggle"
            onClick={() => setLang(isMl ? 'en' : 'ml')}
            aria-label="Toggle language"
          >
            <Globe size={14} />
            <span>{isMl ? 'EN' : 'ML'}</span>
          </button>
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}

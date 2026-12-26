import { useEffect, useState } from 'react';
import { Calendar, Download, HeartHandshake, Home, Users } from 'lucide-react';

export default function MobileBottomNav({ lang }) {
  const isMl = lang === 'ml';
  const [active, setActive] = useState('top');

  const items = [
    { id: 'top', href: '#top', label: isMl ? 'ഹോം' : 'Home', Icon: Home },
    { id: 'schedule', href: '#schedule', label: isMl ? 'പരിപാടി' : 'Events', Icon: Calendar },
    { id: 'donors', href: '#donors', label: isMl ? 'സംഭാവന' : 'Donors', Icon: Users },
    { id: 'pond', href: '#pond', label: isMl ? 'കുളം' : 'Donate', Icon: HeartHandshake },
    { id: 'gallery', href: '#gallery', label: isMl ? 'നോട്ടീസ്' : 'Notice', Icon: Download },
  ];

  useEffect(() => {
    const sectionIds = items.map((i) => i.id);
    const onScroll = () => {
      const marker = window.innerHeight * 0.38;
      let current = sectionIds[0];
      for (let i = 0; i < sectionIds.length; i++) {
        const el = document.getElementById(sectionIds[i]);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= marker) {
            current = sectionIds[i];
          }
        }
      }
      setActive(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className="mobile-bottom-nav" aria-label={isMl ? 'മൊബൈൽ നാവിഗേഷൻ' : 'Mobile Navigation'}>
      {items.map(({ id, href, label, Icon }) => (
        <a
          key={id}
          href={href}
          className={`mobile-nav-item ${active === id ? 'active' : ''}`}
          onClick={() => setActive(id)}
        >
          <span className="mobile-nav-icon">
            <Icon size={19} />
          </span>
          <span className="mobile-nav-label">{label}</span>
        </a>
      ))}
    </nav>
  );
}

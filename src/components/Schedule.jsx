import { useEffect, useState } from 'react';
import { Clock, Flame, Music, Sparkles, Sun } from 'lucide-react';
import { festivalData } from '../data/festivalData.js';

function getEventIcon(ev) {
  if (ev.cultural) return <Music size={15} />;
  if (ev.highlight) return <Sparkles size={15} />;
  const timeText = ev.timeMl || '';
  if (timeText.includes('വൈക') || timeText.includes('രാത്രി')) {
    return <Flame size={15} />;
  }
  if (timeText.includes('രാവിലെ') || timeText.includes('ഉച്ച')) {
    return <Sun size={15} />;
  }
  return <Clock size={15} />;
}

export default function Schedule({ lang }) {
  const [activeDay, setActiveDay] = useState(1);
  const [pulseDay, setPulseDay] = useState(null);
  const isMl = lang === 'ml';

  useEffect(() => {
    const onScroll = () => {
      const marker = window.innerHeight * 0.35;
      let currentId = 1;
      for (const day of festivalData.days) {
        const el = document.getElementById(`day-${day.id}`);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= marker) {
            currentId = day.id;
          }
        }
      }
      setActiveDay(currentId);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const jumpToDay = (id) => {
    setActiveDay(id);
    setPulseDay(id);
    setTimeout(() => {
      setPulseDay((prev) => (prev === id ? null : prev));
    }, 1300);

    const el = document.getElementById(`day-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="schedule" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker">{isMl ? 'കാര്യപരിപാടികൾ' : 'Program Schedule'}</div>
          <h2 className="section-title">
            {isMl ? 'മൂന്ന് ദിവസത്തെ ഉത്സവ പരിപാടികൾ' : 'Three-Day Festival Schedule'}
          </h2>
          <div className="title-ornament" />
        </div>
      </div>

      <div className="day-jump-bar" role="navigation" aria-label={isMl ? 'ദിവസങ്ങളിലേക്ക്' : 'Jump to Day'}>
        <div className="container">
          <div className="day-tabs day-tabs-sliding">
            <span
              className="day-tab-indicator"
              aria-hidden="true"
              style={{ transform: `translateX(${(activeDay - 1) * 100}%)` }}
            />
            {festivalData.days.map((day) => (
              <button
                key={day.id}
                type="button"
                className={`day-tab ${activeDay === day.id ? 'active' : ''}`}
                aria-current={activeDay === day.id ? 'true' : undefined}
                onClick={() => jumpToDay(day.id)}
              >
                <strong className="day-tab-full">{isMl ? day.labelMl : day.labelEn}</strong>
                <strong className="day-tab-short">{isMl ? `ദിവസം ${day.id}` : `Day ${day.id}`}</strong>
                <span className="day-tab-date-full">{isMl ? day.dateMl : day.dateEn}</span>
                <span className="day-tab-date-short">
                  {isMl ? `ജനു ${14 + day.id}` : `Jan ${14 + day.id}`}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container">
        <div className="stacked-days">
          {festivalData.days.map((day, dayIndex) => {
            const nextDay = festivalData.days[dayIndex + 1];
            return (
              <div key={day.id} id={`day-${day.id}`} className="day-block">
                <div
                  className={`day-banner day-banner-prominent reveal-item ${
                    pulseDay === day.id ? 'day-banner-pulse' : ''
                  }`}
                >
                  <span className="day-pill-num">
                    {isMl ? day.labelMl : day.labelEn}
                  </span>
                  <h3>
                    {isMl
                      ? `${day.dateMl.replace(/\s+(\S+)$/, ' - $1')}`
                      : day.dateEn}
                  </h3>
                  <p className="day-banner-date">
                    ({isMl ? day.malayalamDateMl : day.malayalamDateEn})
                  </p>
                  {day.extraNoteMl && (
                    <p className="day-banner-note">
                      {isMl ? day.extraNoteMl : day.extraNoteEn}
                    </p>
                  )}
                </div>

                <div className="timeline">
                  {day.events.map((ev, idx) => (
                    <article
                      key={`${day.id}-${idx}`}
                      className={`timeline-card ${ev.highlight ? 'highlight' : ''} ${
                        ev.cultural ? 'cultural' : ''
                      }`}
                    >
                      <div className="timeline-time">
                        {getEventIcon(ev)}
                        <span>{isMl ? ev.timeMl : ev.timeEn}</span>
                      </div>
                      <div>
                        <div className="timeline-title">{isMl ? ev.titleMl : ev.titleEn}</div>
                        {(ev.noteMl || ev.noteEn) && (
                          <p className="timeline-note">{isMl ? ev.noteMl : ev.noteEn}</p>
                        )}
                        {(ev.sponsorMl || ev.sponsorEn) && (
                          <span className="sponsor-tag">
                            {isMl ? ev.sponsorMl : ev.sponsorEn}
                          </span>
                        )}
                      </div>
                    </article>
                  ))}
                </div>

                <div className="day-sponsors-box reveal-item">
                  <h4>{isMl ? day.sponsorsHeadingMl : day.sponsorsHeadingEn}</h4>
                  <div className="day-sponsors-grid">
                    {day.sponsors.map((sp, i) => (
                      <div className="day-sponsor-item" key={i}>
                        {sp}
                      </div>
                    ))}
                  </div>
                </div>

                {nextDay && (
                  <div className="next-day-divider" aria-hidden="true">
                    <span>
                      ✦ {isMl ? `തുടർന്ന് ${nextDay.labelMl}` : `${nextDay.labelEn} Follows Below`} ↓
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

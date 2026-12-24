import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Clock, Music, Sparkles } from 'lucide-react';
import { festivalData } from '../data/festivalData.js';

export default function Schedule({ lang }) {
  const [activeDay, setActiveDay] = useState(1);
  const [slideDir, setSlideDir] = useState('next');
  const touchStartX = useRef(null);
  const touchStartY = useRef(null);
  const isMl = lang === 'ml';
  const current = festivalData.days.find((d) => d.id === activeDay) || festivalData.days[0];

  const selectDay = (nextId) => {
    if (nextId === activeDay || nextId < 1 || nextId > festivalData.days.length) return;
    setSlideDir(nextId > activeDay ? 'next' : 'prev');
    setActiveDay(nextId);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    // Trigger only for clear horizontal swipes
    if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0 && activeDay < festivalData.days.length) {
        selectDay(activeDay + 1);
      } else if (dx > 0 && activeDay > 1) {
        selectDay(activeDay - 1);
      }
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

        <div className="day-tabs" role="tablist" aria-label="Festival Days">
          {festivalData.days.map((day) => (
            <button
              key={day.id}
              type="button"
              role="tab"
              aria-selected={activeDay === day.id}
              className={`day-tab ${activeDay === day.id ? 'active' : ''}`}
              onClick={() => selectDay(day.id)}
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

        <div
          key={current.id}
          className={`tab-panel-animate ${slideDir === 'prev' ? 'slide-prev' : 'slide-next'}`}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="day-banner">
            <div className="day-banner-row">
              <button
                type="button"
                className="day-arrow-btn"
                onClick={() => selectDay(activeDay - 1)}
                disabled={activeDay === 1}
                aria-label={isMl ? 'മുൻ ദിവസം' : 'Previous Day'}
              >
                <ChevronLeft size={18} />
              </button>
              <div>
                <h3>{isMl ? current.labelMl : current.labelEn}</h3>
                <p className="day-banner-date">
                  {isMl
                    ? `${current.dateMl.replace(/\s+(\S+)$/, ' - $1')} (${current.malayalamDateMl})`
                    : `${current.dateEn} (${current.malayalamDateEn})`}
                </p>
              </div>
              <button
                type="button"
                className="day-arrow-btn"
                onClick={() => selectDay(activeDay + 1)}
                disabled={activeDay === festivalData.days.length}
                aria-label={isMl ? 'അടുത്ത ദിവസം' : 'Next Day'}
              >
                <ChevronRight size={18} />
              </button>
            </div>
            {current.extraNoteMl && (
              <p className="day-banner-note">
                {isMl ? current.extraNoteMl : current.extraNoteEn}
              </p>
            )}
            <div className="swipe-hint">
              {isMl ? '← ദിവസങ്ങൾ മാറ്റാൻ സ്വൈപ്പ് ചെയ്യുക →' : '← Swipe left or right to switch days →'}
            </div>
          </div>

          <div className="timeline">
            {current.events.map((ev, idx) => (
              <article
                key={`${current.id}-${idx}`}
                style={{ '--stagger': idx }}
                className={`timeline-card timeline-stagger ${ev.highlight ? 'highlight' : ''} ${
                  ev.cultural ? 'cultural' : ''
                }`}
              >
                <div className="timeline-time">
                  {ev.cultural ? (
                    <Music size={15} />
                  ) : ev.highlight ? (
                    <Sparkles size={15} />
                  ) : (
                    <Clock size={15} />
                  )}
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

          <div className="day-sponsors-box">
            <h4>{isMl ? current.sponsorsHeadingMl : current.sponsorsHeadingEn}</h4>
            <div className="day-sponsors-grid">
              {(isMl ? current.sponsors : current.sponsorsEn).map((sp, i) => (
                <div className="day-sponsor-item" key={i}>
                  {sp}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

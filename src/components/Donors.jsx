import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { festivalData } from '../data/festivalData.js';

export default function Donors({ lang }) {
  const [tab, setTab] = useState('rice');
  const [query, setQuery] = useState('');
  const isMl = lang === 'ml';

  const list =
    tab === 'rice'
      ? isMl
        ? festivalData.riceDonors
        : festivalData.riceDonorsEn
      : isMl
        ? festivalData.oilDonors
        : festivalData.oilDonorsEn;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter((entry) => entry.toLowerCase().includes(q));
  }, [list, query]);

  return (
    <section id="donors" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker">{isMl ? 'കൃതജ്ഞത' : 'Gratitude'}</div>
          <h2 className="section-title">
            {isMl ? 'സംഭാവനകളും നേർച്ചകളും നൽകുന്നവർ' : 'Donors & Special Offerings'}
          </h2>
          <div className="title-ornament" />
        </div>

        <div className="donor-controls">
          <div className="donor-tabs" role="tablist">
            <button
              type="button"
              className={`donor-tab ${tab === 'rice' ? 'active' : ''}`}
              onClick={() => setTab('rice')}
            >
              {isMl
                ? `അരി സംഭാവന (${festivalData.riceDonors.length})`
                : `Rice Donors (${festivalData.riceDonors.length})`}
            </button>
            <button
              type="button"
              className={`donor-tab ${tab === 'oil' ? 'active' : ''}`}
              onClick={() => setTab('oil')}
            >
              {isMl
                ? `എണ്ണ സംഭാവന (${festivalData.oilDonors.length})`
                : `Oil Donors (${festivalData.oilDonors.length})`}
            </button>
          </div>

          <div className="search-box">
            <Search size={16} className="search-icon" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isMl ? 'പേര് അല്ലെങ്കിൽ സ്ഥലം തിരയുക...' : 'Search name or place...'}
            />
          </div>
        </div>

        <div key={`${tab}-${query}`} className="donor-grid tab-panel-animate">
          {filtered.map((donor, idx) => (
            <div className="donor-card" key={`${tab}-${donor}-${idx}`}>
              <span className="donor-num">{idx + 1}</span>
              <span>{donor}</span>
            </div>
          ))}
          {filtered.length === 0 && (
            <p style={{ color: 'var(--text-muted)' }}>
              {isMl ? 'തിരയുന്ന പേര് കണ്ടെത്താനായില്ല.' : 'No matching donor found.'}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

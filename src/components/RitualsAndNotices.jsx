import { AlertCircle, Flame, Sparkles, Volume2 } from 'lucide-react';
import { festivalData } from '../data/festivalData.js';

export default function RitualsAndNotices({ lang }) {
  const isMl = lang === 'ml';

  return (
    <section id="rituals" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker">{isMl ? 'പ്രധാന വിവരങ്ങൾ' : 'Important Info'}</div>
          <h2 className="section-title">
            {isMl ? 'മാസ പൂജകളും അറിയിപ്പുകളും' : 'Regular Rituals & Festival Guidelines'}
          </h2>
          <div className="title-ornament" />
        </div>

        <div className="two-col-grid">
          <div className="info-panel reveal-item">
            <h3>
              <Flame size={20} />
              <span>{isMl ? 'പ്രധാന മാസ / വാർഷിക പൂജകൾ' : 'Monthly & Annual Poojas'}</span>
            </h3>
            <ul className="ritual-list">
              {(isMl
                ? festivalData.regularRituals.listMl
                : festivalData.regularRituals.listEn
              ).map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <div className="kumkuma-box">
              <strong>
                {isMl
                  ? festivalData.regularRituals.highlightMl
                  : festivalData.regularRituals.highlightEn}
              </strong>
              <span>
                {isMl
                  ? festivalData.regularRituals.benefitMl
                  : festivalData.regularRituals.benefitEn}
              </span>
            </div>
          </div>

          <div className="info-panel reveal-item">
            <h3>
              <AlertCircle size={20} />
              <span>{isMl ? 'പ്രത്യേക അറിയിപ്പുകൾ (NB)' : 'Important Notices (NB)'}</span>
            </h3>
            {festivalData.notices.map((n) => (
              <div className="nb-item" key={n.num}>
                <div className="nb-badge">{n.num}</div>
                <p style={{ margin: 0, fontSize: '0.94rem' }}>{isMl ? n.ml : n.en}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="stage-credits-box reveal-item">
          <div className="stage-credit-item">
            <div className="stage-credit-icon" aria-hidden="true">
              <Sparkles size={19} />
            </div>
            <div>
              <div className="stage-credit-label">
                {isMl ? 'സ്റ്റേജ് / പന്തൽവർക്സ്' : 'Stage & Pandal Works'}
              </div>
              <div className="stage-credit-value">
                {isMl ? festivalData.stageCredits.pandalMl : festivalData.stageCredits.pandalEn}
              </div>
            </div>
          </div>

          <div className="stage-credit-item">
            <div className="stage-credit-icon" aria-hidden="true">
              <Volume2 size={19} />
            </div>
            <div>
              <div className="stage-credit-label">
                {isMl ? 'ശബ്ദവും വെളിച്ചവും' : 'Sound & Lights'}
              </div>
              <div className="stage-credit-value">{festivalData.stageCredits.sound}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { Check, Copy, HeartHandshake } from 'lucide-react';
import { festivalData } from '../data/festivalData.js';

export default function PondRenovation({ lang }) {
  const [copiedField, setCopiedField] = useState(null);
  const isMl = lang === 'ml';
  const pond = festivalData.pondRenovation;

  const copyText = (value, field) => {
    navigator.clipboard?.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 1800);
  };

  const fields = [
    {
      key: 'name',
      label: isMl ? 'അക്കൗണ്ട് പേര്' : 'Account Name',
      value: isMl ? pond.accountName : pond.accountNameEn,
      copyable: false,
    },
    {
      key: 'bank',
      label: isMl ? 'ബാങ്ക് & ശാഖ' : 'Bank & Branch',
      value: isMl ? `${pond.bankMl}, ${pond.branchMl}` : `${pond.bank}, ${pond.branch}`,
      copyable: false,
    },
    {
      key: 'acc',
      label: isMl ? 'അക്കൗണ്ട് നമ്പർ' : 'Account Number',
      value: pond.accountNo,
      copyable: true,
    },
    {
      key: 'ifsc',
      label: 'IFSC Code',
      value: pond.ifsc,
      copyable: true,
    },
    {
      key: 'upi',
      label: 'UPI ID',
      value: pond.upi,
      copyable: true,
    },
  ];

  return (
    <section id="pond" className="section section-dark">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker">
            <HeartHandshake size={15} />
            <span>{isMl ? 'സഹായ അഭ്യർത്ഥന' : 'Devotee Appeal'}</span>
          </div>
          <h2 className="section-title">{isMl ? pond.titleMl : pond.titleEn}</h2>
          <div className="title-ornament" />
        </div>

        <div className="pond-card reveal-item">
          <p
            style={{
              textAlign: 'center',
              fontSize: '1.05rem',
              maxWidth: '680px',
              margin: '0 auto 1.4rem',
              color: 'rgba(255,248,234,0.92)',
            }}
          >
            {isMl ? pond.descMl : pond.descEn}
          </p>

          <div className="bank-grid">
            {fields.map((f) => (
              <div className="bank-item" key={f.key}>
                <div className="bank-item-label">{f.label}</div>
                <div className="bank-item-value">
                  <span>{f.value}</span>
                  {f.copyable && (
                    <button
                      type="button"
                      className={`copy-btn ${copiedField === f.key ? 'copied' : ''}`}
                      onClick={() => copyText(f.value, f.key)}
                      aria-label={`Copy ${f.label}`}
                    >
                      {copiedField === f.key ? (
                        <>
                          <Check size={14} aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={14} aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '1.4rem' }}>
            <a
              href={`upi://pay?pa=${pond.upi}&pn=${encodeURIComponent(pond.accountNameEn)}&cu=INR`}
              className="btn btn-gold"
            >
              <HeartHandshake size={18} />
              <span>{isMl ? 'UPI വഴി സംഭാവന ചെയ്യുക' : 'Donate via UPI'}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

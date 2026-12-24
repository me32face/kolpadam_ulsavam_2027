import { useState } from 'react';
import { Check, Download, FileText, Share2 } from 'lucide-react';
import { festivalData } from '../data/festivalData.js';

export default function NoticeGallery({ lang }) {
  const isMl = lang === 'ml';
  const [shared, setShared] = useState(false);

  const handleShare = async () => {
    const shareText = isMl
      ? `${festivalData.temple.nameMl} — ${festivalData.festival.titleMl} (${festivalData.festival.datesMl})`
      : `${festivalData.temple.nameEn} — ${festivalData.festival.titleEn} (${festivalData.festival.datesEn})`;
    const shareUrl = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: shareText,
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch {
        // User cancelled native share sheet; do nothing
        return;
      }
    }

    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`${shareText}\n${shareUrl}`)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setShared(true);
    setTimeout(() => setShared(false), 2000);
  };

  return (
    <section id="gallery" className="section section-alt">
      <div className="container">
        <div className="notice-download-card reveal-item">
          <div className="notice-download-icon" aria-hidden="true">
            <FileText size={32} />
          </div>
          <h2 className="section-title" style={{ marginBottom: '0.5rem' }}>
            {isMl ? 'ഔദ്യോഗിക ഉത്സവ നോട്ടീസ്' : 'Official Festival Notice'}
          </h2>
          <p className="notice-download-desc">
            {isMl
              ? 'മകരഭരണി മഹോത്സവം 2027-ന്റെ പൂർണ്ണ വിവരങ്ങളടങ്ങിയ ഔദ്യോഗിക PDF നോട്ടീസ് ഇവിടെ നിന്ന് ഡൗൺലോഡ് ചെയ്യാം.'
              : 'Download the complete official PDF notice for Makarabharani Mahotsavam 2027.'}
          </p>
          <div className="notice-actions">
            <a
              href="/notice/Makarabharani-Ulsavam-2027-Notice.pdf"
              download="Makarabharani-Ulsavam-2027-Notice.pdf"
              className="btn btn-gold notice-download-btn"
            >
              <Download size={20} />
              <span>{isMl ? 'നോട്ടീസ് ഡൗൺലോഡ് ചെയ്യുക (PDF)' : 'Download Notice (PDF)'}</span>
            </a>

            <button
              type="button"
              onClick={handleShare}
              className="btn btn-crimson-outline"
            >
              {shared ? <Check size={18} /> : <Share2 size={18} />}
              <span>
                {shared
                  ? isMl
                    ? 'പങ്കിട്ടു'
                    : 'Shared'
                  : isMl
                    ? 'കുടുംബാംഗങ്ങൾക്ക് പങ്കിടുക'
                    : 'Share Festival'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

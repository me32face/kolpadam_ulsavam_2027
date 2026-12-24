import { useEffect, useRef, useState } from 'react';
import { Check, Download, FileText, Loader2, Share2 } from 'lucide-react';
import { festivalData } from '../data/festivalData.js';

const NOTICE_PDF_URL = '/notice/Makarabharani-Ulsavam-2027-Notice.pdf';
const NOTICE_PDF_NAME = 'Makarabharani-Ulsavam-2027-Notice.pdf';

const formatMB = (bytes) => `${(bytes / (1024 * 1024)).toFixed(1)} MB`;

export default function NoticeGallery({ lang }) {
  const isMl = lang === 'ml';
  const [shared, setShared] = useState(false);
  const [downloadState, setDownloadState] = useState('idle'); // 'idle' | 'loading' | 'done' | 'error'
  const [progress, setProgress] = useState(null); // 0-100 when total size is known, null otherwise
  const [loadedBytes, setLoadedBytes] = useState(0);
  const [totalBytes, setTotalBytes] = useState(0);
  const abortRef = useRef(null);
  const resetTimerRef = useRef(null);
  const revokeTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      clearTimeout(resetTimerRef.current);
      clearTimeout(revokeTimerRef.current);
    };
  }, []);

  const handleDownload = async (e) => {
    e.preventDefault();
    if (downloadState === 'loading') return;

    clearTimeout(resetTimerRef.current);
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setDownloadState('loading');
    setProgress(null);
    setLoadedBytes(0);
    setTotalBytes(0);

    try {
      const response = await fetch(NOTICE_PDF_URL, { signal: controller.signal });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const contentEncoding = response.headers.get('content-encoding');
      const contentLength = Number(response.headers.get('content-length'));
      const hasReliableTotal =
        (!contentEncoding || contentEncoding === 'identity') &&
        Number.isFinite(contentLength) &&
        contentLength > 0;
      const total = hasReliableTotal ? contentLength : 0;

      if (total > 0) {
        setTotalBytes(total);
        setProgress(0);
      }

      let blob;
      if (response.body && typeof response.body.getReader === 'function') {
        const reader = response.body.getReader();
        const chunks = [];
        let loaded = 0;
        let lastUpdate = 0;

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          chunks.push(value);
          loaded += value.byteLength;

          const now = performance.now();
          if (now - lastUpdate > 50) {
            lastUpdate = now;
            setLoadedBytes(loaded);
            if (total > 0 && loaded <= total) {
              setProgress(Math.min(100, Math.round((loaded / total) * 100)));
            } else if (total > 0 && loaded > total) {
              setTotalBytes(0);
              setProgress(null);
            }
          }
        }

        setLoadedBytes(loaded);
        if (total > 0 && loaded <= total) {
          setProgress(100);
        }
        blob = new Blob(chunks, { type: 'application/pdf' });
      } else {
        blob = await response.blob();
        setProgress(100);
      }

      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = NOTICE_PDF_NAME;
      document.body.appendChild(link);
      link.click();
      link.remove();
      clearTimeout(revokeTimerRef.current);
      revokeTimerRef.current = setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);

      setDownloadState('done');
      resetTimerRef.current = setTimeout(() => {
        setDownloadState('idle');
        setProgress(null);
        setLoadedBytes(0);
        setTotalBytes(0);
      }, 2800);
    } catch (err) {
      if (err.name === 'AbortError') return;
      setDownloadState('error');
      setProgress(null);
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
      }
    }
  };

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

  const isLoading = downloadState === 'loading';
  const isDone = downloadState === 'done';
  const isError = downloadState === 'error';

  const buttonLabel = isLoading
    ? isMl
      ? `ഡൗൺലോഡ് ചെയ്യുന്നു...${progress !== null ? ` ${progress}%` : ''}`
      : `Downloading...${progress !== null ? ` ${progress}%` : ''}`
    : isDone
      ? isMl
        ? 'ഡൗൺലോഡ് പൂർത്തിയായി'
        : 'Downloaded'
      : isMl
        ? 'നോട്ടീസ് ഡൗൺലോഡ് ചെയ്യുക (PDF)'
        : 'Download Notice (PDF)';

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
              href={NOTICE_PDF_URL}
              download={NOTICE_PDF_NAME}
              onClick={handleDownload}
              aria-disabled={isLoading}
              aria-busy={isLoading}
              className={`btn btn-gold notice-download-btn ${isLoading ? 'is-loading' : ''} ${
                isDone ? 'is-done' : ''
              }`}
            >
              {isLoading ? (
                <Loader2 size={20} className="notice-spin" aria-hidden="true" />
              ) : isDone ? (
                <Check size={20} aria-hidden="true" />
              ) : (
                <Download size={20} aria-hidden="true" />
              )}
              <span>{buttonLabel}</span>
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

          {isLoading && (
            <div className="notice-download-progress" role="status" aria-live="polite">
              <div className="notice-progress-track">
                <div
                  className={`notice-progress-fill ${progress === null ? 'indeterminate' : ''}`}
                  style={progress !== null ? { width: `${progress}%` } : undefined}
                />
              </div>
              <div className="notice-progress-meta">
                <span>
                  {totalBytes > 0 && loadedBytes <= totalBytes
                    ? `${formatMB(loadedBytes)} / ${formatMB(totalBytes)}`
                    : loadedBytes > 0
                      ? formatMB(loadedBytes)
                      : isMl
                        ? 'തയ്യാറാക്കുന്നു...'
                        : 'Preparing download...'}
                </span>
                {progress !== null && <span>{progress}%</span>}
              </div>
            </div>
          )}

          {isError && (
            <p className="notice-download-error" role="alert">
              {isMl
                ? 'ഡൗൺലോഡ് പരാജയപ്പെട്ടു. ദയവായി വീണ്ടും ശ്രമിക്കുക.'
                : 'Download failed. Please try again.'}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

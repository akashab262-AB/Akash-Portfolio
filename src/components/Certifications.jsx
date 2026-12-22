import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  FileCheck2,
  FileClock,
  X,
} from 'lucide-react';
import { certifications } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Certifications.css';

export default function Certifications() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeIndex, setActiveIndex] = useState(null);
  const ref = useScrollReveal();

  const categories = useMemo(() => {
    const unique = Array.from(new Set(certifications.map((c) => c.category)));
    return ['All', ...unique];
  }, []);

  const filtered = useMemo(
    () =>
      selectedCategory === 'All'
        ? certifications
        : certifications.filter((c) => c.category === selectedCategory),
    [selectedCategory]
  );

  const activeCert = activeIndex !== null ? filtered[activeIndex] : null;

  const goNext = useCallback(() => {
    if (activeIndex === null) return;
    setActiveIndex((prev) => (prev + 1) % filtered.length);
  }, [activeIndex, filtered.length]);

  const goPrev = useCallback(() => {
    if (activeIndex === null) return;
    setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
  }, [activeIndex, filtered.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, goNext, goPrev]);

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setActiveIndex(null);
  };

  return (
    <section id="certifications" className="section section--alt">
      <div className="container reveal" ref={ref}>
        <div className="certs__header-row">
          <div className="section-header certs__header">
            <span className="section-eyebrow">Credentials</span>
            <h2 className="section-title">Certifications</h2>
            <p className="section-subtitle">
              Seven completed certifications led by Data Analytics, Power BI, SQL, and Microsoft
              Excel, plus supporting technical foundations. Original files preview full-size with
              direct download once uploaded.
            </p>
          </div>

          <div className="certs__filters" role="group" aria-label="Filter certifications by category">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-btn ${selectedCategory === cat ? 'is-active' : ''}`}
                aria-pressed={selectedCategory === cat}
                onClick={() => handleCategoryChange(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="certs__grid">
          {filtered.map((cert, idx) => {
            const hasFile = Boolean(cert.fileUrl);
            const isImage = hasFile && cert.fileType === 'image';

            return (
              <article key={cert.id} className="cert-card">
                <button
                  type="button"
                  className="cert-card__preview"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Preview details for ${cert.title}`}
                >
                  {isImage ? (
                    <img
                      src={cert.fileUrl}
                      alt={`${cert.title} certificate from ${cert.issuer}`}
                      className="cert-card__img"
                      loading="lazy"
                    />
                  ) : (
                    <div className="cert-card__doc-frame">
                      <span className="cert-card__doc-index">CERT {cert.index}</span>
                      <span className="cert-card__doc-icon" aria-hidden="true">
                        {hasFile ? (
                          <FileCheck2 size={24} strokeWidth={1.5} />
                        ) : (
                          <FileClock size={22} strokeWidth={1.5} />
                        )}
                      </span>
                      <p className="cert-card__doc-issuer">{cert.issuer}</p>
                      <p className="cert-card__doc-status">
                        {hasFile ? 'Original PDF ready' : 'Original file pending upload'}
                      </p>
                    </div>
                  )}

                  <span className="cert-card__hover-hint" aria-hidden="true">
                    <Eye size={14} strokeWidth={1.8} />
                    Inspect
                  </span>
                </button>

                <div className="cert-card__body">
                  <div className="cert-card__meta-top">
                    <span className="cert-card__category">{cert.category}</span>
                    {cert.grade && <span className="cert-card__grade">{cert.grade}</span>}
                  </div>

                  <h3 className="cert-card__title">{cert.title}</h3>
                  <p className="cert-card__issuer">{cert.issuer}</p>

                  {(cert.date || cert.duration) && (
                    <p className="cert-card__date">
                      {cert.date}
                      {cert.date && cert.duration ? ` · ${cert.duration}` : cert.duration}
                    </p>
                  )}

                  <div className="cert-card__actions">
                    <button
                      type="button"
                      className="cert-card__action-btn"
                      onClick={() => setActiveIndex(idx)}
                    >
                      <Eye size={14} strokeWidth={1.8} />
                      Preview
                    </button>

                    {hasFile ? (
                      <a
                        href={cert.fileUrl}
                        download
                        className="cert-card__action-btn cert-card__action-btn--primary"
                      >
                        <Download size={14} strokeWidth={1.8} />
                        Download
                      </a>
                    ) : (
                      <span className="cert-card__action-pending" title={`Upload to ${cert.expectedFile}`}>
                        Awaiting file
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {activeCert && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-lightbox-title"
          onClick={() => setActiveIndex(null)}
        >
          <div className="modal-panel modal-panel--wide" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <p className="cert-lightbox__eyebrow">
                  Certificate {activeCert.index} of {String(certifications.length).padStart(2, '0')} ·{' '}
                  {activeCert.issuer}
                </p>
                <h3 id="cert-lightbox-title" className="cert-lightbox__title">
                  {activeCert.title}
                </h3>
              </div>

              <button
                type="button"
                className="modal-close"
                aria-label="Close certificate lightbox"
                onClick={() => setActiveIndex(null)}
              >
                <X size={20} strokeWidth={1.8} />
              </button>
            </div>

            <div className="modal-body">
              <div className="cert-lightbox__viewer">
                {activeCert.fileUrl && activeCert.fileType === 'image' ? (
                  <img
                    src={activeCert.fileUrl}
                    alt={`${activeCert.title} certificate from ${activeCert.issuer}`}
                    className="cert-lightbox__img"
                  />
                ) : activeCert.fileUrl && activeCert.fileType === 'pdf' ? (
                  <iframe
                    src={activeCert.fileUrl}
                    title={`${activeCert.title} certificate PDF`}
                    className="cert-lightbox__pdf"
                  />
                ) : (
                  <div className="cert-lightbox__empty">
                    <FileClock size={34} strokeWidth={1.4} aria-hidden="true" />
                    <h4>Original certificate file not uploaded yet</h4>
                    <p>
                      No fabricated certificate image is displayed here. To enable full-size preview
                      and direct download, place the original certificate at:
                    </p>
                    <code className="cert-lightbox__path">{activeCert.expectedFile}</code>
                    <p className="cert-lightbox__hint">
                      Then set <code>fileUrl</code> and <code>fileType</code> in{' '}
                      <code>src/data/portfolioData.js</code>.
                    </p>
                  </div>
                )}
              </div>

              <dl className="cert-lightbox__details">
                <div>
                  <dt>Issuer</dt>
                  <dd>{activeCert.issuer}</dd>
                </div>
                <div>
                  <dt>Domain</dt>
                  <dd>{activeCert.category}</dd>
                </div>
                {activeCert.date && (
                  <div>
                    <dt>Period</dt>
                    <dd>{activeCert.date}</dd>
                  </div>
                )}
                {activeCert.grade && (
                  <div>
                    <dt>Grade</dt>
                    <dd>{activeCert.grade}</dd>
                  </div>
                )}
              </dl>

              <div className="cert-lightbox__footer">
                <div className="cert-lightbox__nav">
                  <button
                    type="button"
                    className="btn btn--secondary btn--sm"
                    onClick={goPrev}
                    disabled={filtered.length <= 1}
                    aria-label="Previous certificate"
                  >
                    <ChevronLeft size={16} strokeWidth={1.8} />
                    Previous
                  </button>
                  <span className="cert-lightbox__counter">
                    {activeIndex + 1} / {filtered.length}
                  </span>
                  <button
                    type="button"
                    className="btn btn--secondary btn--sm"
                    onClick={goNext}
                    disabled={filtered.length <= 1}
                    aria-label="Next certificate"
                  >
                    Next
                    <ChevronRight size={16} strokeWidth={1.8} />
                  </button>
                </div>

                {activeCert.fileUrl ? (
                  <a href={activeCert.fileUrl} download className="btn btn--primary btn--sm">
                    <Download size={15} strokeWidth={1.8} />
                    Download Original
                  </a>
                ) : (
                  <button
                    type="button"
                    className="btn btn--secondary btn--sm"
                    disabled
                    aria-disabled="true"
                  >
                    <Download size={15} strokeWidth={1.8} />
                    File Pending
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

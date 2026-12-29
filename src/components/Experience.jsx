import { useCallback, useEffect, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  MapPin,
  X,
} from 'lucide-react';
import { experience } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Experience.css';

export default function Experience() {
  const [lightboxState, setLightboxState] = useState(null);
  const ref = useScrollReveal();

  const activeCerts = lightboxState ? lightboxState.certs : [];
  const activeCert = lightboxState ? activeCerts[lightboxState.index] : null;

  const goNext = useCallback(() => {
    setLightboxState((prev) =>
      prev ? { ...prev, index: (prev.index + 1) % prev.certs.length } : null
    );
  }, []);

  const goPrev = useCallback(() => {
    setLightboxState((prev) =>
      prev
        ? { ...prev, index: (prev.index - 1 + prev.certs.length) % prev.certs.length }
        : null
    );
  }, []);

  useEffect(() => {
    if (!lightboxState) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxState(null);
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxState, goNext, goPrev]);

  return (
    <section id="experience" className="section">
      <div className="container reveal" ref={ref}>
        <div className="section-header">
          <span className="section-eyebrow">Training</span>
          <h2 className="section-title">Internship &amp; Training</h2>
          <p className="section-subtitle">
            Verified technical training programs completed with documented assessment grades and
            certificates.
          </p>
        </div>

        <div className="exp-stack">
          {experience.map((item) => (
            <article key={item.id} className="exp-card">
              <div className="exp-card__side">
                <span className="exp-card__type">{item.type}</span>
                <p className="exp-card__duration">
                  <Calendar size={14} strokeWidth={1.7} />
                  {item.duration}
                </p>
                <p className="exp-card__org-meta">
                  <MapPin size={14} strokeWidth={1.7} />
                  Trichy, Tamil Nadu
                </p>
              </div>

              <div className="exp-card__main">
                <h3 className="exp-card__org">{item.organization}</h3>
                <p className="exp-card__subtitle">{item.role}</p>

                <div className="exp-card__block">
                  <h4 className="exp-card__label">Training Areas</h4>
                  <ul className="exp-card__areas">
                    {item.trainingAreas.map((area) => (
                      <li key={area} className="tag">
                        {area}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="exp-card__block">
                  <h4 className="exp-card__label">Verified Achievements</h4>
                  <ul className="exp-card__achievements">
                    {item.achievements.map((achievement) => (
                      <li key={achievement}>
                        <CheckCircle2 size={16} strokeWidth={1.8} aria-hidden="true" />
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {item.certificates?.length > 0 && (
                  <div className="exp-card__block exp-card__certs-block">
                    <h4 className="exp-card__label">Internship Certificates</h4>
                    <div className="exp-certs__grid">
                      {item.certificates.map((cert, idx) => (
                        <div key={cert.id} className="exp-cert">
                          <button
                            type="button"
                            className="exp-cert__preview"
                            onClick={() =>
                              setLightboxState({ certs: item.certificates, index: idx })
                            }
                            aria-label={`Preview ${cert.title} certificate from ${cert.issuer}`}
                          >
                            <img
                              src={cert.previewUrl}
                              alt={`${cert.title} certificate issued by ${cert.issuer}`}
                              className="exp-cert__img"
                              loading="lazy"
                            />
                            <span className="exp-cert__hint" aria-hidden="true">
                              <Eye size={14} strokeWidth={1.8} />
                              Preview
                            </span>
                          </button>

                          <div className="exp-cert__body">
                            <div className="exp-cert__top">
                              <span className="exp-cert__id">{cert.credentialId}</span>
                              <span className="exp-cert__grade">{cert.grade}</span>
                            </div>
                            <h5 className="exp-cert__title">{cert.title}</h5>
                            <p className="exp-cert__meta">
                              {cert.period} · Issued {cert.issuedDate}
                            </p>
                            <div className="exp-cert__actions">
                              <button
                                type="button"
                                className="exp-cert__btn"
                                onClick={() =>
                                  setLightboxState({ certs: item.certificates, index: idx })
                                }
                              >
                                <Eye size={14} strokeWidth={1.8} />
                                View
                              </button>
                              <a
                                href={cert.fileUrl}
                                download={cert.downloadName}
                                className="exp-cert__btn exp-cert__btn--primary"
                              >
                                <Download size={14} strokeWidth={1.8} />
                                Download
                              </a>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {activeCert && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="exp-cert-lightbox-title"
          onClick={() => setLightboxState(null)}
        >
          <div className="modal-panel modal-panel--wide" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <p className="exp-lightbox__eyebrow">
                  {activeCert.issuer} · ID: {activeCert.credentialId}
                </p>
                <h3 id="exp-cert-lightbox-title" className="exp-lightbox__title">
                  {activeCert.title}
                </h3>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Close certificate preview"
                onClick={() => setLightboxState(null)}
              >
                <X size={20} strokeWidth={1.8} />
              </button>
            </div>

            <div className="modal-body">
              <div className="exp-lightbox__viewer">
                <img
                  src={activeCert.fileUrl}
                  alt={`${activeCert.title} certificate from ${activeCert.issuer}`}
                  className="exp-lightbox__img"
                />
              </div>

              <dl className="exp-lightbox__details">
                <div>
                  <dt>Issuer</dt>
                  <dd>{activeCert.issuer}</dd>
                </div>
                <div>
                  <dt>Certificate ID</dt>
                  <dd>{activeCert.credentialId}</dd>
                </div>
                <div>
                  <dt>Period</dt>
                  <dd>{activeCert.period}</dd>
                </div>
                <div>
                  <dt>Grade</dt>
                  <dd>{activeCert.grade}</dd>
                </div>
              </dl>

              <div className="exp-lightbox__footer">
                <div className="exp-lightbox__nav">
                  <button
                    type="button"
                    className="btn btn--secondary btn--sm"
                    onClick={goPrev}
                    disabled={activeCerts.length <= 1}
                    aria-label="Previous certificate"
                  >
                    <ChevronLeft size={16} strokeWidth={1.8} />
                    Previous
                  </button>
                  <span className="exp-lightbox__counter">
                    {lightboxState.index + 1} / {activeCerts.length}
                  </span>
                  <button
                    type="button"
                    className="btn btn--secondary btn--sm"
                    onClick={goNext}
                    disabled={activeCerts.length <= 1}
                    aria-label="Next certificate"
                  >
                    Next
                    <ChevronRight size={16} strokeWidth={1.8} />
                  </button>
                </div>

                <a
                  href={activeCert.fileUrl}
                  download={activeCert.downloadName}
                  className="btn btn--primary btn--sm"
                >
                  <Download size={15} strokeWidth={1.8} />
                  Download Original
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

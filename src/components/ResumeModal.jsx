import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import {
  certifications,
  education,
  experience,
  personalInfo,
  projects,
  skillCategories,
} from '../data/portfolioData';
import './ResumeModal.css';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div className="modal-panel modal-panel--wide" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header no-print">
          <div>
            <p className="resume-modal__eyebrow">Printable Summary</p>
            <h3 id="resume-modal-title" className="resume-modal__title">
              {personalInfo.name} — Resume Preview
            </h3>
          </div>
          <div className="resume-modal__header-actions">
            <button
              type="button"
              className="btn btn--primary btn--sm"
              onClick={() => window.print()}
            >
              <Printer size={15} strokeWidth={1.8} />
              Print / Save PDF
            </button>
            <button
              type="button"
              className="modal-close"
              aria-label="Close resume preview"
              onClick={onClose}
            >
              <X size={20} strokeWidth={1.8} />
            </button>
          </div>
        </div>

        <div className="modal-body">
          <p className="resume-modal__notice no-print">
            To serve your original resume file directly, place it at{' '}
            <code>public/Akash_K_Resume.pdf</code> and set <code>personalInfo.resumeUrl</code> in{' '}
            <code>src/data/portfolioData.js</code>.
          </p>

          <article className="resume-sheet resume-print-area">
            <header className="resume-sheet__header">
              <h2>{personalInfo.displayName}</h2>
              <p className="resume-sheet__role">{personalInfo.role}</p>
              <p className="resume-sheet__contact">
                {personalInfo.email} · {personalInfo.phone} · {personalInfo.location}
              </p>
              <p className="resume-sheet__links">
                linkedin.com/in/akashk2226 · github.com/akashab262-AB
              </p>
            </header>

            <section className="resume-sheet__section">
              <h3>Education</h3>
              {education.map((edu) => (
                <div key={edu.id} className="resume-sheet__row">
                  <div>
                    <strong>{edu.degree}</strong>
                    <p>{edu.institution}</p>
                  </div>
                  <div className="resume-sheet__right">
                    <span>{edu.period}</span>
                    <strong>
                      {edu.metricLabel}: {edu.metricValue}
                    </strong>
                  </div>
                </div>
              ))}
            </section>

            <section className="resume-sheet__section">
              <h3>Internship &amp; Training</h3>
              {experience.map((exp) => (
                <div key={exp.id} className="resume-sheet__row">
                  <div>
                    <strong>{exp.organization}</strong>
                    <p>{exp.trainingAreas.join(' · ')}</p>
                    <p className="resume-sheet__muted">{exp.achievements.join(' ')}</p>
                  </div>
                  <div className="resume-sheet__right">
                    <span>{exp.duration}</span>
                  </div>
                </div>
              ))}
            </section>

            <section className="resume-sheet__section">
              <h3>Technical Skills</h3>
              <ul className="resume-sheet__skills">
                {skillCategories.map((cat) => (
                  <li key={cat.id}>
                    <strong>{cat.title}:</strong> {cat.skills.join(', ')}
                  </li>
                ))}
              </ul>
            </section>

            <section className="resume-sheet__section">
              <h3>Projects</h3>
              {projects.map((proj) => (
                <div key={proj.id} className="resume-sheet__proj">
                  <div className="resume-sheet__proj-head">
                    <strong>{proj.title}</strong>
                    <span>{proj.technologies.join(', ')}</span>
                  </div>
                  <p>{proj.description}</p>
                </div>
              ))}
            </section>

            <section className="resume-sheet__section">
              <h3>Certifications</h3>
              <ul className="resume-sheet__certs">
                {certifications.map((cert) => (
                  <li key={cert.id}>
                    {cert.title} — {cert.issuer}
                    {cert.grade ? ` (${cert.grade})` : ''}
                  </li>
                ))}
              </ul>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
}

import { GraduationCap } from 'lucide-react';
import { education } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Education.css';

export default function Education() {
  const ref = useScrollReveal();

  return (
    <section id="education" className="section">
      <div className="container reveal" ref={ref}>
        <div className="section-header">
          <span className="section-eyebrow">Academics</span>
          <h2 className="section-title">Education</h2>
          <p className="section-subtitle">
            Academic foundation in artificial intelligence, data science, and computer fundamentals.
          </p>
        </div>

        <ol className="edu-list">
          {education.map((item) => (
            <li key={item.id} className="edu-item">
              <div className="edu-item__period">
                <span>{item.period}</span>
                {item.status && <span className="edu-item__status">{item.status}</span>}
              </div>

              <div className="edu-item__marker" aria-hidden="true">
                <span className="edu-item__dot">
                  <GraduationCap size={14} strokeWidth={1.8} />
                </span>
              </div>

              <div className="edu-item__content">
                <div className="edu-item__main">
                  <h3 className="edu-item__degree">{item.degree}</h3>
                  <p className="edu-item__institution">{item.institution}</p>
                </div>
                <div className="edu-item__metric">
                  <span className="edu-item__metric-label">{item.metricLabel}</span>
                  <span className="edu-item__metric-value">{item.metricValue}</span>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

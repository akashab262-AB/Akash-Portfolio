import { BarChart3, Database, SearchCode } from 'lucide-react';
import { domains } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Domains.css';

const iconMap = {
  BarChart3,
  Database,
  SearchCode,
};

export default function Domains() {
  const ref = useScrollReveal();

  return (
    <section id="focus" className="section">
      <div className="container reveal" ref={ref}>
        <div className="section-header">
          <span className="section-eyebrow">Data Analytics Focus</span>
          <h2 className="section-title">Core Analytics Workflow</h2>
          <p className="section-subtitle">
            My career focus centers on Data Analytics — from preparing clean datasets and querying
            records with SQL to building interactive Power BI dashboards and Excel reports.
          </p>
        </div>

        <div className="domains__grid">
          {domains.map((domain, idx) => {
            const Icon = iconMap[domain.icon];
            const styleKey = idx === 0 ? 'analytics' : idx === 1 ? 'engineering' : 'ai';
            return (
              <article
                key={domain.id}
                id={`focus-${domain.id}`}
                className={`domain-card domain-card--${styleKey}`}
              >
                <div className="domain-card__top">
                  <span className="domain-card__num">STAGE {domain.number}</span>
                  <span className="domain-card__icon" aria-hidden="true">
                    {Icon && <Icon size={20} strokeWidth={1.7} />}
                  </span>
                </div>

                <h3 className="domain-card__title">{domain.title}</h3>
                <p className="domain-card__desc">{domain.description}</p>

                <div className="domain-card__tech-wrap">
                  <p className="domain-card__tech-label">Tools &amp; Concepts</p>
                  <ul className="domain-card__tech-list">
                    {domain.technologies.map((tech) => (
                      <li key={tech} className="tag">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        <p className="domains__note">
          These reflect my Data Analytics learning focus and career goal rather than claims of
          senior industry experience.
        </p>
      </div>
    </section>
  );
}

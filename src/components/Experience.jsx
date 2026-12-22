import { CheckCircle2, Calendar, MapPin } from 'lucide-react';
import { experience } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Experience.css';

export default function Experience() {
  const ref = useScrollReveal();

  return (
    <section id="experience" className="section">
      <div className="container reveal" ref={ref}>
        <div className="section-header">
          <span className="section-eyebrow">Training</span>
          <h2 className="section-title">Internship &amp; Training</h2>
          <p className="section-subtitle">
            Verified technical training programs completed with documented assessment grades.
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
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

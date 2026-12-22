import { aboutContent } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './About.css';

export default function About() {
  const ref = useScrollReveal();

  return (
    <section id="about" className="section section--alt">
      <div className="container reveal" ref={ref}>
        <div className="about__grid">
          <div className="about__lead">
            <span className="section-eyebrow">About</span>
            <h2 className="section-title">Focused on clarity, accuracy, and data-driven insights.</h2>
            <dl className="about__facts">
              {aboutContent.highlights.map((item) => (
                <div key={item.label} className="about__fact">
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="about__body">
            {aboutContent.paragraphs.map((paragraph, idx) => (
              <p key={idx} className={idx === 0 ? 'about__p about__p--lead' : 'about__p'}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

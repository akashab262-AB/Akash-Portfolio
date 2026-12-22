import { skillCategories } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Skills.css';

export default function Skills() {
  const ref = useScrollReveal();

  return (
    <section id="skills" className="section section--alt">
      <div className="container reveal" ref={ref}>
        <div className="section-header">
          <span className="section-eyebrow">Capabilities</span>
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle">
            Analytics, reporting, database, and programming skills focused on Data Analyst roles —
            presented honestly without arbitrary proficiency percentages.
          </p>
        </div>

        <div className="skills__grid">
          {skillCategories.map((category) => (
            <article key={category.id} className="skill-group">
              <div className="skill-group__header">
                <span className="skill-group__index">{category.index}</span>
                <h3 className="skill-group__title">{category.title}</h3>
              </div>
              <p className="skill-group__desc">{category.description}</p>
              <ul className="skill-group__list">
                {category.skills.map((skill) => (
                  <li key={skill} className="skill-group__item">
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

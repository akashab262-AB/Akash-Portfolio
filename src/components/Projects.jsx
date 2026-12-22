import { useEffect, useState } from 'react';
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import { projects } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import ProjectVisual from './ProjectVisual';
import './Projects.css';

const filterOptions = [
  { id: 'all', label: 'All Projects' },
  { id: 'analytics', label: 'Data Analytics' },
  { id: 'database', label: 'Database & Java' },
  { id: 'academic', label: 'Academic Projects' },
];

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const ref = useScrollReveal();

  const visibleProjects =
    filter === 'all' ? projects : projects.filter((p) => p.domainKey === filter);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="section section--alt">
      <div className="container reveal" ref={ref}>
        <div className="projects__header-row">
          <div className="section-header projects__header">
            <span className="section-eyebrow">Selected Work</span>
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-subtitle">
              Led by an interactive Power BI analytics dashboard, alongside supporting database and
              academic coursework projects.
            </p>
          </div>

          <div className="projects__filters" role="group" aria-label="Filter projects by domain">
            {filterOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                className={`filter-btn ${filter === option.id ? 'is-active' : ''}`}
                aria-pressed={filter === option.id}
                onClick={() => setFilter(option.id)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="projects__grid">
          {visibleProjects.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-card__visual">
                <ProjectVisual type={project.visualType} />
                <span className="project-card__num">{project.number}</span>
              </div>

              <div className="project-card__body">
                <p className={`project-card__domain project-card__domain--${project.domainKey}`}>
                  {project.domain}
                </p>
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__desc">{project.description}</p>

                <ul className="project-card__tech" aria-label="Technologies used">
                  {project.technologies.map((tech) => (
                    <li key={tech} className="tag tag--mono">
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="project-card__footer">
                  <button
                    type="button"
                    className="project-card__detail-btn"
                    onClick={() => setSelectedProject(project)}
                  >
                    Project Overview
                    <ArrowUpRight size={15} strokeWidth={1.8} />
                  </button>

                  {(project.githubUrl || project.demoUrl) && (
                    <div className="project-card__links">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-card__icon-link"
                          aria-label={`${project.title} source code on GitHub`}
                        >
                          <Github size={15} strokeWidth={1.8} />
                        </a>
                      )}
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-card__icon-link"
                          aria-label={`${project.title} live demo`}
                        >
                          <ExternalLink size={15} strokeWidth={1.8} />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <p className={`project-card__domain project-card__domain--${selectedProject.domainKey}`}>
                  Project {selectedProject.number} · {selectedProject.domain}
                </p>
                <h3 id="project-modal-title" className="project-modal__title">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
              >
                <X size={20} strokeWidth={1.8} />
              </button>
            </div>

            <div className="modal-body">
              <div className="project-modal__visual">
                <ProjectVisual type={selectedProject.visualType} />
              </div>

              <p className="project-modal__desc">{selectedProject.description}</p>

              <div className="project-modal__section">
                <h4 className="project-modal__label">Key Focus Areas</h4>
                <ul className="project-modal__highlights">
                  {selectedProject.highlights.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="project-modal__section">
                <h4 className="project-modal__label">Technologies Used</h4>
                <ul className="project-card__tech">
                  {selectedProject.technologies.map((tech) => (
                    <li key={tech} className="tag tag--mono">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              {(selectedProject.githubUrl || selectedProject.demoUrl) ? (
                <div className="project-modal__actions">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--primary btn--sm"
                    >
                      <Github size={15} strokeWidth={1.8} />
                      View Repository
                    </a>
                  )}
                  {selectedProject.demoUrl && (
                    <a
                      href={selectedProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--secondary btn--sm"
                    >
                      <ExternalLink size={15} strokeWidth={1.8} />
                      Live Demo
                    </a>
                  )}
                </div>
              ) : (
                <p className="project-modal__note">
                  Live repository and demo links will be added when published.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

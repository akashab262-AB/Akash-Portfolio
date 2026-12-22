import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { navItems, personalInfo } from '../data/portfolioData';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#home" className="footer__name">
              {personalInfo.displayName}
            </a>
            <p className="footer__tagline">{personalInfo.careerInterests}</p>
          </div>

          <nav className="footer__nav" aria-label="Footer navigation">
            {navItems.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="footer__link">
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            &copy; {year} {personalInfo.name}. {personalInfo.location}.
          </p>

          <div className="footer__actions">
            <a
              href={`mailto:${personalInfo.email}`}
              className="footer__icon-link"
              aria-label="Email Akash K"
            >
              <Mail size={16} strokeWidth={1.7} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__icon-link"
              aria-label="LinkedIn profile"
            >
              <Linkedin size={16} strokeWidth={1.7} />
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__icon-link"
              aria-label="GitHub profile"
            >
              <Github size={16} strokeWidth={1.7} />
            </a>
            <a href="#home" className="footer__top-btn">
              Back to top
              <ArrowUp size={14} strokeWidth={1.8} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

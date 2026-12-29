import { useState } from 'react';
import {
  ArrowDownRight,
  Award,
  BadgeCheck,
  BarChart3,
  CheckCircle2,
  Database,
  Download,
  FileText,
  GraduationCap,
  Mail,
} from 'lucide-react';
import { certifications, personalInfo } from '../data/portfolioData';
import './Hero.css';

export default function Hero({ onOpenResume }) {
  const [avatarMode, setAvatarMode] = useState(
    personalInfo.profilePhoto ? 'photo' : 'tech'
  );

  const handleResumeClick = () => {
    if (personalInfo.resumeUrl) {
      const link = document.createElement('a');
      link.href = personalInfo.resumeUrl;
      link.download = 'Akash_K_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      onOpenResume();
    }
  };

  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="hero__status-pill">
            <span className="hero__status-dot" aria-hidden="true" />
            <span>Aspiring Data Analyst • SSM Institute of Engineering &amp; Technology</span>
          </p>

          <h1 className="hero__headline">
            Hi, I&apos;m <span className="text-gradient">{personalInfo.name}</span>
          </h1>

          <p className="hero__tagline">
            &ldquo;{personalInfo.headline}&rdquo;
          </p>

          <div className="hero__career-bar">
            {personalInfo.careerInterests}
          </div>

          <p className="hero__intro">{personalInfo.intro}</p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn--primary">
              Explore My Work
              <ArrowDownRight size={16} strokeWidth={2} />
            </a>
            <a href="#certifications" className="btn btn--secondary">
              <Award size={16} strokeWidth={1.8} />
              View Certifications
            </a>
            <a href="#contact" className="btn btn--secondary">
              <Mail size={16} strokeWidth={1.8} />
              Contact Me
            </a>
            <button type="button" className="btn btn--ghost" onClick={handleResumeClick}>
              <Download size={16} strokeWidth={1.8} />
              Download Resume
            </button>
          </div>

          {/* 4 Verified Highlight Stat Cards */}
          <dl className="hero__stats" aria-label="Verified academic highlights">
            <div className="hero__stat-card">
              <div className="hero__stat-top">
                <dt>Academics</dt>
                <GraduationCap size={15} className="hero__stat-icon--indigo" aria-hidden="true" />
              </div>
              <dd>{personalInfo.cgpa} CGPA</dd>
            </div>

            <div className="hero__stat-card">
              <div className="hero__stat-top">
                <dt>Class 12</dt>
                <FileText size={15} className="hero__stat-icon--cyan" aria-hidden="true" />
              </div>
              <dd>78%</dd>
            </div>

            <div className="hero__stat-card">
              <div className="hero__stat-top">
                <dt>GR Soft Tech</dt>
                <Award size={15} className="hero__stat-icon--amber" aria-hidden="true" />
              </div>
              <dd>Grade A</dd>
            </div>

            <div className="hero__stat-card">
              <div className="hero__stat-top">
                <dt>Certifications</dt>
                <BadgeCheck size={15} className="hero__stat-icon--emerald" aria-hidden="true" />
              </div>
              <dd>{certifications.length} Completed</dd>
            </div>
          </dl>
        </div>

        <aside className="hero__profile" aria-label="Profile overview card">
          <div className="hero__card-outer">
            <div className="hero__card">
              <div className="hero__mode-switch" role="tablist" aria-label="Avatar display mode">
                <button
                  type="button"
                  role="tab"
                  aria-selected={avatarMode === 'tech'}
                  className={`hero__mode-btn ${avatarMode === 'tech' ? 'is-active' : ''}`}
                  onClick={() => setAvatarMode('tech')}
                >
                  Tech Avatar
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={avatarMode === 'photo'}
                  className={`hero__mode-btn ${avatarMode === 'photo' ? 'is-active' : ''}`}
                  onClick={() => setAvatarMode('photo')}
                >
                  Photo Frame
                </button>
              </div>

              <div className="hero__avatar-stage">
                <span className="hero__float-chip hero__float-chip--top">
                  <BarChart3 size={13} strokeWidth={1.9} aria-hidden="true" />
                  Power BI &amp; DAX
                </span>

                <span className="hero__float-chip hero__float-chip--bottom">
                  <Database size={13} strokeWidth={1.9} aria-hidden="true" />
                  SQL &amp; Excel
                </span>

                {avatarMode === 'photo' && personalInfo.profilePhoto ? (
                  <div className="hero__photo-wrap">
                    <div className="hero__portrait-ring">
                      <img
                        src={personalInfo.profilePhoto}
                        alt={`${personalInfo.name} — ${personalInfo.role}`}
                        className="hero__portrait-img"
                      />
                    </div>
                  </div>
                ) : avatarMode === 'photo' ? (
                  <div className="hero__photo-empty">
                    <div className="hero__ak-box hero__ak-box--sm">
                      <span>{personalInfo.initials}</span>
                    </div>
                    <p className="hero__photo-empty-title">Photo Frame Ready</p>
                    <p className="hero__photo-empty-hint">
                      Place image at <code>public/profile.jpg</code>
                    </p>
                  </div>
                ) : (
                  <div className="hero__tech-frame">
                    <div className="hero__tech-glow" aria-hidden="true" />
                    <div className="hero__ak-box">
                      <span>{personalInfo.initials}</span>
                    </div>
                    <p className="hero__card-name">{personalInfo.name}</p>
                    <p className="hero__card-sub">Aspiring Data Analyst</p>
                    <span className="hero__college-pill">
                      <CheckCircle2 size={12} strokeWidth={2.2} aria-hidden="true" />
                      SSM IET, Dindigul
                    </span>
                  </div>
                )}
              </div>

              <dl className="hero__meta">
                <div className="hero__meta-row">
                  <dt>Institution:</dt>
                  <dd>SSM Institute of Engg &amp; Tech</dd>
                </div>
                <div className="hero__meta-row">
                  <dt>Current CGPA:</dt>
                  <dd className="hero__meta-accent">{personalInfo.cgpa} / 10.0</dd>
                </div>
                <div className="hero__meta-row">
                  <dt>Duration:</dt>
                  <dd>{personalInfo.duration}</dd>
                </div>
                <div className="hero__meta-row">
                  <dt>Location:</dt>
                  <dd>Dindigul, Tamil Nadu</dd>
                </div>
              </dl>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

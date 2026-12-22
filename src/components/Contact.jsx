import { useState } from 'react';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Contact.css';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState(null);
  const ref = useScrollReveal();

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please add a short subject.';
    if (form.message.trim().length < 10) {
      next.message = 'Please write at least 10 characters.';
    }
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }

    const body = `Hi Akash,\n\n${form.message.trim()}\n\nBest regards,\n${form.name.trim()}\n${form.email.trim()}`;
    const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      form.subject.trim()
    )}&body=${encodeURIComponent(body)}`;

    setSubmitted(true);
    setErrors({});
    window.location.href = mailtoUrl;
  };

  const handleCopy = async (field, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const handleReset = () => {
    setForm(initialForm);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section id="contact" className="section section--last">
      <div className="container reveal" ref={ref}>
        <div className="contact__grid">
          <div className="contact__info">
            <span className="section-eyebrow">Contact</span>
            <h2 className="section-title">
              Let&apos;s Connect and Create Something Meaningful.
            </h2>
            <p className="contact__intro">
              Open to Data Analytics internships, entry-level Data Analyst opportunities, reporting
              tasks, and data-focused collaborations.
            </p>

            <ul className="contact__details">
              <li className="contact__detail-row">
                <span className="contact__icon" aria-hidden="true">
                  <Mail size={17} strokeWidth={1.7} />
                </span>
                <div className="contact__detail-text">
                  <span className="contact__detail-label">Email</span>
                  <a href={`mailto:${personalInfo.email}`} className="contact__detail-value">
                    {personalInfo.email}
                  </a>
                </div>
                <button
                  type="button"
                  className="contact__copy-btn"
                  onClick={() => handleCopy('email', personalInfo.email)}
                  aria-label="Copy email address"
                >
                  {copiedField === 'email' ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </li>

              <li className="contact__detail-row">
                <span className="contact__icon" aria-hidden="true">
                  <Phone size={17} strokeWidth={1.7} />
                </span>
                <div className="contact__detail-text">
                  <span className="contact__detail-label">Phone</span>
                  <a href={`tel:${personalInfo.phoneHref}`} className="contact__detail-value">
                    {personalInfo.phone}
                  </a>
                </div>
                <button
                  type="button"
                  className="contact__copy-btn"
                  onClick={() => handleCopy('phone', personalInfo.phone)}
                  aria-label="Copy phone number"
                >
                  {copiedField === 'phone' ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </li>

              <li className="contact__detail-row">
                <span className="contact__icon" aria-hidden="true">
                  <MapPin size={17} strokeWidth={1.7} />
                </span>
                <div className="contact__detail-text">
                  <span className="contact__detail-label">Location</span>
                  <span className="contact__detail-value">{personalInfo.location}</span>
                </div>
              </li>
            </ul>

            <div className="contact__socials">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary btn--sm"
              >
                <Linkedin size={15} strokeWidth={1.8} />
                LinkedIn
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary btn--sm"
              >
                <Github size={15} strokeWidth={1.8} />
                GitHub
              </a>
            </div>
          </div>

          <div className="contact__form-card">
            {submitted ? (
              <div className="contact__success" role="status">
                <span className="contact__success-icon" aria-hidden="true">
                  <Check size={20} strokeWidth={2} />
                </span>
                <h3>Draft ready in your email app</h3>
                <p>
                  Your validated message to <strong>{personalInfo.email}</strong> has been prepared.
                  If your mail client did not open automatically, please send it directly using the
                  email address shown.
                </p>
                <button type="button" className="btn btn--secondary btn--sm" onClick={handleReset}>
                  Write another message
                </button>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="contact-name">Name</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your name"
                      value={form.name}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'err-name' : undefined}
                    />
                    {errors.name && (
                      <span id="err-name" className="form-error">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-email">Email</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'err-email' : undefined}
                    />
                    {errors.email && (
                      <span id="err-email" className="form-error">
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-subject">Subject</label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="Opportunity, collaboration, or inquiry"
                    value={form.subject}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'err-subject' : undefined}
                  />
                  {errors.subject && (
                    <span id="err-subject" className="form-error">
                      {errors.subject}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Write your message here..."
                    value={form.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'err-message' : undefined}
                  />
                  {errors.message && (
                    <span id="err-message" className="form-error">
                      {errors.message}
                    </span>
                  )}
                </div>

                <div className="form-submit-row">
                  <button type="submit" className="btn btn--primary">
                    <Send size={15} strokeWidth={1.8} />
                    Send Message
                  </button>
                  <span className="form-note">Opens your default email client</span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

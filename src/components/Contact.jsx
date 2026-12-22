import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, Send } from 'lucide-react';
import { PERSONAL } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [ref, visible] = useReveal();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const hasPlaceholders =
    PERSONAL.emailIsPlaceholder || PERSONAL.githubIsPlaceholder || PERSONAL.linkedinIsPlaceholder;

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = 'Please add a short subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please write a message (at least 10 characters).';
    }
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setErrors({});
    setSubmitted(true);
    setForm(INITIAL_FORM);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div ref={ref} className={`reveal${visible ? ' is-visible' : ''}`}>
          <div className="section-header">
            <p className="section-eyebrow">Contact</p>
            <h2 className="section-title">
              Let&apos;s build something <span className="gradient-text">meaningful</span>
            </h2>
            <p className="section-subtitle">
              Interested in discussing internships, frontend/UI-UX projects, or collaborations? Reach out using the links below or send a message.
            </p>
          </div>

          <div className="contact-grid">
            <aside className="glass-card contact-info">
              <h3>Connect with me</h3>
              <p>
                I&apos;m currently a 3rd year Computer Science undergraduate based in {PERSONAL.location}, open to remote and on-site internship opportunities.
              </p>

              <div className="contact-links">
                <a href={`mailto:${PERSONAL.email}`} className="contact-link-card">
                  <span className="contact-link-icon" aria-hidden="true">
                    <Mail size={19} />
                  </span>
                  <span className="contact-link-text">
                    <span>Email</span>
                    <strong>{PERSONAL.email}</strong>
                  </span>
                  <ArrowUpRight size={16} color="#7f89a8" aria-hidden="true" />
                </a>

                <a
                  href={PERSONAL.github}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-link-card"
                >
                  <span className="contact-link-icon" aria-hidden="true">
                    <GitHubIcon size={19} />
                  </span>
                  <span className="contact-link-text">
                    <span>GitHub</span>
                    <strong>{PERSONAL.githubHandle}</strong>
                  </span>
                  <ArrowUpRight size={16} color="#7f89a8" aria-hidden="true" />
                </a>

                <a
                  href={PERSONAL.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-link-card"
                >
                  <span className="contact-link-icon" aria-hidden="true">
                    <LinkedInIcon size={19} />
                  </span>
                  <span className="contact-link-text">
                    <span>LinkedIn</span>
                    <strong>{PERSONAL.linkedinHandle}</strong>
                  </span>
                  <ArrowUpRight size={16} color="#7f89a8" aria-hidden="true" />
                </a>
              </div>

              {hasPlaceholders && (
                <p className="placeholder-hint">
                  Placeholder links are currently used because no resume file was attached. Replace your email, GitHub, and LinkedIn inside <code>src/data/portfolioData.js</code>.
                </p>
              )}
            </aside>

            <form className="glass-card contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className={`field${errors.name ? ' has-error' : ''}`}>
                  <label htmlFor="contact-name">Your Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={form.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'err-name' : undefined}
                  />
                  {errors.name && (
                    <span id="err-name" className="field-error">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className={`field${errors.email ? ' has-error' : ''}`}>
                  <label htmlFor="contact-email">Email Address</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'err-email' : undefined}
                  />
                  {errors.email && (
                    <span id="err-email" className="field-error">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className={`field${errors.subject ? ' has-error' : ''}`}>
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="Internship opportunity / Project collaboration"
                  value={form.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'err-subject' : undefined}
                />
                {errors.subject && (
                  <span id="err-subject" className="field-error">
                    {errors.subject}
                  </span>
                )}
              </div>

              <div className={`field${errors.message ? ' has-error' : ''}`}>
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell me a little about the role, project, or idea..."
                  value={form.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'err-message' : undefined}
                />
                {errors.message && (
                  <span id="err-message" className="field-error">
                    {errors.message}
                  </span>
                )}
              </div>

              {submitted && (
                <div className="form-success" role="status">
                  <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>
                    Message validated! This static portfolio form is ready to connect to a backend or service like Formspree / EmailJS when you deploy.
                  </span>
                </div>
              )}

              <div>
                <button type="submit" className="btn btn-primary">
                  <Send size={16} aria-hidden="true" />
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

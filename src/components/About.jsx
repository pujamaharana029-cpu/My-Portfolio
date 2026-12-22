import React from 'react';
import { UserCheck } from 'lucide-react';
import { ABOUT } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export default function About() {
  const [ref, visible] = useReveal();

  return (
    <section id="about" className="section">
      <div className="container">
        <div ref={ref} className={`reveal${visible ? ' is-visible' : ''}`}>
          <div className="section-header">
            <p className="section-eyebrow">About Me</p>
            <h2 className="section-title">
              Curious builder focused on <span className="gradient-text">clean software &amp; UX</span>
            </h2>
            <p className="section-subtitle">
              A concise overview of my academic foundation, technical interests, and engineering direction.
            </p>
          </div>

          <div className="about-grid">
            <article className="glass-card about-narrative">
              <p className="about-lead">{ABOUT.summary}</p>
              {ABOUT.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </article>

            <aside className="glass-card about-snapshot" aria-label="Personal biodata summary">
              <h3 className="snapshot-title">
                <UserCheck size={16} aria-hidden="true" />
                Quick Profile &amp; Biodata
              </h3>

              <div className="snapshot-grid">
                {ABOUT.highlights.map((item) => (
                  <div key={item.label} className="snapshot-item">
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}

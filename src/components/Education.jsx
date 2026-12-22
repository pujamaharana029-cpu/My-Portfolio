import React from 'react';
import { EDUCATION } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export default function Education() {
  const [ref, visible] = useReveal();

  return (
    <section id="education" className="section">
      <div className="container">
        <div ref={ref} className={`reveal${visible ? ' is-visible' : ''}`}>
          <div className="section-header">
            <p className="section-eyebrow">Education</p>
            <h2 className="section-title">
              My academic <span className="gradient-text">journey</span>
            </h2>
            <p className="section-subtitle">
              Strong academic consistency in Computer Science, mathematics, and engineering fundamentals.
            </p>
          </div>

          <div className="timeline">
            {EDUCATION.map((item) => (
              <article
                key={item.title}
                className={`glass-card timeline-item${item.current ? ' is-current' : ''}`}
              >
                <span className="timeline-node" aria-hidden="true" />
                <div className="timeline-top">
                  <span className="timeline-period">{item.period}</span>
                  <span className="timeline-score">{item.score}</span>
                </div>
                <h3>{item.title}</h3>
                <p className="timeline-institution">
                  {item.institution} · <span style={{ color: 'var(--text-muted)' }}>{item.status}</span>
                </p>
                <p className="timeline-desc">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

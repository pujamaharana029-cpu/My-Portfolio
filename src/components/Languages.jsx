import React from 'react';
import { LANGUAGES } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export default function Languages() {
  const [ref, visible] = useReveal();

  return (
    <section id="languages" className="section" style={{ paddingTop: 24 }}>
      <div className="container">
        <div ref={ref} className={`reveal${visible ? ' is-visible' : ''}`}>
          <div className="section-header">
            <p className="section-eyebrow">Languages</p>
            <h2 className="section-title">
              Languages I <span className="gradient-text">communicate in</span>
            </h2>
          </div>

          <div className="languages-grid">
            {LANGUAGES.map((lang) => (
              <article key={lang.name} className="glass-card language-card">
                <div className="language-glyph" aria-hidden="true">
                  {lang.script}
                </div>
                <div>
                  <h3>{lang.name}</h3>
                  <p>{lang.note}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

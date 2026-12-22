import React from 'react';
import { Code2, Database, Globe, Wrench } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

const ICONS = {
  Code2,
  Globe,
  Database,
  Wrench,
};

export default function Skills() {
  const [ref, visible] = useReveal();

  return (
    <section id="skills" className="section">
      <div className="container">
        <div ref={ref} className={`reveal${visible ? ' is-visible' : ''}`}>
          <div className="section-header">
            <p className="section-eyebrow">Technical Skills</p>
            <h2 className="section-title">
              Tools &amp; technologies I <span className="gradient-text">build with</span>
            </h2>
            <p className="section-subtitle">
              Grouped directly from my resume — focused on practical fundamentals without arbitrary percentage bars.
            </p>
          </div>

          <div className="skills-grid">
            {SKILL_GROUPS.map((group) => {
              const Icon = ICONS[group.icon] || Code2;
              const isBlue = group.accent === 'blue';

              return (
                <article
                  key={group.id}
                  className={`glass-card skill-card${isBlue ? ' skill-card--blue' : ''}`}
                >
                  <div className="skill-card-head">
                    <div className="skill-icon" aria-hidden="true">
                      <Icon size={22} />
                    </div>
                    <div>
                      <h3>{group.title}</h3>
                      <p>{group.subtitle}</p>
                    </div>
                  </div>

                  <ul className="skill-pills" aria-label={`${group.title} list`}>
                    {group.items.map((skill) => (
                      <li key={skill} className="skill-pill">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

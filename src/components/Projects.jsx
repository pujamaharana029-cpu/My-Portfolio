import React from 'react';
import { ArrowUpRight, Image as ImageIcon, LayoutTemplate, ListChecks } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { GitHubIcon } from './SocialIcons';

export function ProjectPreview({ project, compact = false }) {
  if (project.image) {
    return <img src={project.image} alt={`${project.title} preview`} />;
  }

  const isGrocery = project.placeholderType === 'grocery-app';

  return (
    <div className="blueprint-placeholder">
      <div className="blueprint-glow" aria-hidden="true" />

      <div className="blueprint-top">
        <span className="blueprint-badge">
          <ImageIcon size={12} aria-hidden="true" />
          Screenshot Placeholder
        </span>
        <span className="blueprint-number">#{project.number}</span>
      </div>

      <div className="blueprint-center" aria-hidden="true">
        <div className="blueprint-wire">
          <div className="wire-row" style={{ justifyContent: 'space-between' }}>
            <span className="wire-bar wire-bar--blue" style={{ width: '36%' }} />
            <span className="wire-bar wire-bar--dim" style={{ width: '20%' }} />
          </div>

          {isGrocery ? (
            <div className="wire-grid">
              <div className="wire-box" />
              <div className="wire-box" />
              <div className="wire-box" />
            </div>
          ) : (
            <>
              <div className="wire-row">
                <span className="wire-bar" style={{ width: '100%' }} />
              </div>
              <div className="wire-row">
                <span className="wire-bar wire-bar--blue" style={{ width: '68%' }} />
                <span className="wire-bar wire-bar--dim" style={{ width: '28%' }} />
              </div>
              <div className="wire-row">
                <span className="wire-bar wire-bar--dim" style={{ width: '54%' }} />
              </div>
            </>
          )}
        </div>

        {!compact && (
          <p className="blueprint-caption" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            {isGrocery ? <LayoutTemplate size={13} /> : <ListChecks size={13} />}
            Replace with real export in /public/projects/
          </p>
        )}
      </div>
    </div>
  );
}

export default function Projects({ onSelectProject }) {
  const [ref, visible] = useReveal();

  return (
    <section id="projects" className="section">
      <div className="container">
        <div ref={ref} className={`reveal${visible ? ' is-visible' : ''}`}>
          <div className="section-header">
            <p className="section-eyebrow">Featured Projects</p>
            <h2 className="section-title">
              Selected work in <span className="gradient-text">web &amp; UI/UX</span>
            </h2>
            <p className="section-subtitle">
              Click any project card to explore features, tools, and details. Blueprint frames are shown until real screenshots are added.
            </p>
          </div>

          <div className="projects-grid">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                className="glass-card project-card"
                role="button"
                tabIndex={0}
                aria-label={`Open details for ${project.title}`}
                onClick={() => onSelectProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
              >
                <div className="project-media">
                  <ProjectPreview project={project} />
                </div>

                <div className="project-body">
                  <div className="project-meta">
                    <span className="project-category">{project.category}</span>
                    <span className="project-status">{project.status}</span>
                  </div>

                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.shortDescription}</p>

                  <ul className="project-tags" aria-label={`${project.title} technologies`}>
                    {project.technologies.map((tech) => (
                      <li key={tech} className="tag">
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="project-footer">
                    <span className="project-cta">
                      View Details
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </span>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link-inline"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`GitHub link for ${project.title}${project.githubIsPlaceholder ? ' (placeholder URL)' : ''}`}
                    >
                      <GitHubIcon size={15} />
                      {project.githubIsPlaceholder ? 'Repo Link' : 'GitHub'}
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

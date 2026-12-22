import React, { useEffect } from 'react';
import { CheckCircle2, ExternalLink, X } from 'lucide-react';
import { ProjectPreview } from './Projects';
import { GitHubIcon } from './SocialIcons';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close project details"
        >
          <X size={18} />
        </button>

        <div className="modal-hero">
          <ProjectPreview project={project} compact />
        </div>

        <div className="modal-content">
          <span className="project-category">{project.category}</span>
          <h3 id="project-modal-title" className="modal-title">
            {project.title}
          </h3>
          <p className="modal-desc">{project.fullDescription}</p>

          <h4 className="modal-subhead">Key Features &amp; Scope</h4>
          <ul className="modal-features">
            {project.features.map((feat) => (
              <li key={feat}>
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          <h4 className="modal-subhead">Technologies &amp; Tools</h4>
          <ul className="project-tags" style={{ marginBottom: 0 }}>
            {project.technologies.map((tech) => (
              <li key={tech} className="tag">
                {tech}
              </li>
            ))}
          </ul>

          {project.githubIsPlaceholder && (
            <p className="modal-note">
              Note: The repository link and screenshot for this project are currently placeholders. Update{' '}
              <code>src/data/portfolioData.js</code> and add your real image inside <code>public/projects/</code>.
            </p>
          )}

          <div className="modal-actions">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary btn-sm"
            >
              <GitHubIcon size={16} />
              View on GitHub
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <ExternalLink size={15} />
                {project.liveLabel || 'Live Preview'}
              </a>
            )}
            <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

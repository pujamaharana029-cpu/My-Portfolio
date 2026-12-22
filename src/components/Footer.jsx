import React from 'react';
import { PERSONAL } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <strong>{PERSONAL.name}</strong>
            <span>{PERSONAL.role}</span>
          </div>

          <div className="footer-socials" aria-label="Social links">
            <a
              href={PERSONAL.github}
              target="_blank"
              rel="noreferrer"
              className="icon-btn"
              aria-label="GitHub profile"
            >
              <GitHubIcon size={18} />
            </a>
            <a
              href={PERSONAL.linkedin}
              target="_blank"
              rel="noreferrer"
              className="icon-btn"
              aria-label="LinkedIn profile"
            >
              <LinkedInIcon size={18} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {year} {PERSONAL.name}. All rights reserved.</span>
          <span>Built with React &amp; Vite</span>
        </div>
      </div>
    </footer>
  );
}

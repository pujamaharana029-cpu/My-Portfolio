import React from 'react';
import { ArrowDownRight, GraduationCap, Mail, MapPin } from 'lucide-react';
import { PERSONAL } from '../data/portfolioData';
import DevVisual from './DevVisual';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-stagger">
            <div className="hero-badge">
              <span className="status-dot" aria-hidden="true" />
              <span>Open to internships &amp; collaborative projects</span>
            </div>

            <h1 className="hero-title">
              Hi, I&apos;m <span className="gradient-text">{PERSONAL.name}</span>
            </h1>

            <p className="hero-headline">{PERSONAL.headline}</p>

            <p className="hero-intro">{PERSONAL.shortIntro}</p>

            <div className="hero-meta-row">
              <span className="hero-meta-item">
                <GraduationCap size={15} aria-hidden="true" />
                {PERSONAL.degree} · {PERSONAL.academicStatus}
              </span>
              <span className="hero-meta-item">
                <MapPin size={15} aria-hidden="true" />
                {PERSONAL.location}
              </span>
            </div>

            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">
                View My Projects
                <ArrowDownRight size={17} aria-hidden="true" />
              </a>
              <a href="#contact" className="btn btn-secondary">
                <Mail size={16} aria-hidden="true" />
                Contact Me
              </a>
            </div>

            <div className="hero-socials">
              <span className="hero-socials-label">Connect</span>
              <a
                href={PERSONAL.github}
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
                aria-label="GitHub profile (replace placeholder URL in portfolioData.js)"
                title={PERSONAL.githubIsPlaceholder ? 'GitHub (placeholder URL)' : 'GitHub'}
              >
                <GitHubIcon size={19} />
              </a>
              <a
                href={PERSONAL.linkedin}
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
                aria-label="LinkedIn profile (replace placeholder URL in portfolioData.js)"
                title={PERSONAL.linkedinIsPlaceholder ? 'LinkedIn (placeholder URL)' : 'LinkedIn'}
              >
                <LinkedInIcon size={19} />
              </a>
            </div>
          </div>

          <DevVisual />
        </div>
      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll to About section">
        <div className="scroll-mouse">
          <span />
        </div>
        <span>Scroll</span>
      </a>
    </section>
  );
}

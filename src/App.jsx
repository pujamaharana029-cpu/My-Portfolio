import React, { useState } from 'react';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ProjectModal from './components/ProjectModal';
import Education from './components/Education';
import Languages from './components/Languages';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Preloader />

      {/* Subtle ambient grid & drifting glowing gradient orbs */}
      <div className="bg-ambient" aria-hidden="true">
        <div className="bg-grid" />
        <div className="bg-orb bg-orb--purple" />
        <div className="bg-orb bg-orb--blue" />
        <div className="bg-orb bg-orb--lavender" />
      </div>

      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects onSelectProject={setSelectedProject} />
        <Education />
        <Languages />
        <Contact />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

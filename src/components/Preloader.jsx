import React, { useEffect, useState } from 'react';
import { PERSONAL } from '../data/portfolioData';

export default function Preloader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setDone(true), 880);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className={`preloader${done ? ' is-done' : ''}`} aria-hidden={done}>
      <div className="preloader-inner">
        <div className="preloader-mark">{PERSONAL.initials}</div>
        <div className="preloader-bar">
          <span />
        </div>
        <p className="preloader-label">Initializing Portfolio</p>
      </div>
    </div>
  );
}

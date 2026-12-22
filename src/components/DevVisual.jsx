import React from 'react';
import { GraduationCap, Sparkles } from 'lucide-react';
import { PERSONAL } from '../data/portfolioData';

export default function DevVisual() {
  return (
    <div className="dev-visual" aria-label="Animated developer profile illustration">
      <div className="dev-glow" aria-hidden="true" />
      <div className="dev-ring" aria-hidden="true" />
      <div className="dev-ring dev-ring--inner" aria-hidden="true" />

      <div className="float-chip float-chip--top" aria-hidden="true">
        <span className="float-chip-icon">
          <GraduationCap size={15} />
        </span>
        <div>
          <strong>CGPA {PERSONAL.cgpa}</strong>
          <small>B.Tech CSE · {PERSONAL.graduation}</small>
        </div>
      </div>

      <div className="code-window" role="img" aria-label="Code preview of Puja Maharana developer profile">
        <div className="code-window-bar">
          <div className="window-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="window-file">puja.profile.js</span>
          <span style={{ width: 42 }} aria-hidden="true" />
        </div>

        <div className="code-body" aria-hidden="true">
          <div className="code-line">
            <span className="ln">1</span>
            <span>
              <span className="tok-cmt">// Developer profile snapshot</span>
            </span>
          </div>
          <div className="code-line">
            <span className="ln">2</span>
            <span>
              <span className="tok-kw">const</span> <span className="tok-var">developer</span>{' '}
              <span className="tok-punc">= {'{'}</span>
            </span>
          </div>
          <div className="code-line">
            <span className="ln">3</span>
            <span>
              &nbsp;&nbsp;<span className="tok-key">name</span>
              <span className="tok-punc">:</span>{' '}
              <span className="tok-str">&apos;Puja Maharana&apos;</span>
              <span className="tok-punc">,</span>
            </span>
          </div>
          <div className="code-line">
            <span className="ln">4</span>
            <span>
              &nbsp;&nbsp;<span className="tok-key">degree</span>
              <span className="tok-punc">:</span>{' '}
              <span className="tok-str">&apos;B.Tech CSE&apos;</span>
              <span className="tok-punc">,</span>
            </span>
          </div>
          <div className="code-line">
            <span className="ln">5</span>
            <span>
              &nbsp;&nbsp;<span className="tok-key">semester</span>
              <span className="tok-punc">:</span>{' '}
              <span className="tok-str">&apos;5th Sem (2024–2028)&apos;</span>
              <span className="tok-punc">,</span>
            </span>
          </div>
          <div className="code-line">
            <span className="ln">6</span>
            <span>
              &nbsp;&nbsp;<span className="tok-key">focus</span>
              <span className="tok-punc">: [</span>
              <span className="tok-str">&apos;Frontend&apos;</span>
              <span className="tok-punc">,</span>{' '}
              <span className="tok-str">&apos;UI/UX&apos;</span>
              <span className="tok-punc">,</span>{' '}
              <span className="tok-str">&apos;AI&apos;</span>
              <span className="tok-punc">],</span>
            </span>
          </div>
          <div className="code-line">
            <span className="ln">7</span>
            <span>
              &nbsp;&nbsp;<span className="tok-key">stack</span>
              <span className="tok-punc">: [</span>
              <span className="tok-str">&apos;JS&apos;</span>
              <span className="tok-punc">,</span>{' '}
              <span className="tok-str">&apos;Python&apos;</span>
              <span className="tok-punc">,</span>{' '}
              <span className="tok-str">&apos;Java&apos;</span>
              <span className="tok-punc">,</span>{' '}
              <span className="tok-str">&apos;MySQL&apos;</span>
              <span className="tok-punc">],</span>
            </span>
          </div>
          <div className="code-line">
            <span className="ln">8</span>
            <span>
              &nbsp;&nbsp;<span className="tok-key">location</span>
              <span className="tok-punc">:</span>{' '}
              <span className="tok-str">&apos;Odisha, India&apos;</span>
              <span className="tok-punc">,</span>
            </span>
          </div>
          <div className="code-line">
            <span className="ln">9</span>
            <span>
              &nbsp;&nbsp;<span className="tok-key">openToInternships</span>
              <span className="tok-punc">:</span> <span className="tok-num">true</span>
            </span>
          </div>
          <div className="code-line">
            <span className="ln">10</span>
            <span>
              <span className="tok-punc">{'};'}</span>
              <span className="caret" />
            </span>
          </div>
        </div>
      </div>

      <div className="float-chip float-chip--bottom" aria-hidden="true">
        <span className="float-chip-icon">
          <Sparkles size={15} />
        </span>
        <div>
          <strong>UI/UX &amp; Frontend</strong>
          <small>Design · Prototype · Build</small>
        </div>
      </div>
    </div>
  );
}

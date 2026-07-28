import React from 'react';
import './MetricsBanner.css';

export const MetricsBanner: React.FC = () => {
  return (
    <div className="metrics-root" aria-label="Lab Impact Metrics">
      <div className="metrics-card">
        <span className="metrics-number">10</span>
        <span className="metrics-label">AI & Speech Tools</span>
        <span className="metrics-desc">Built & fine-tuned specifically for Navgurukul learners.</span>
      </div>

      <div className="metrics-card">
        <span className="metrics-number">3,000+</span>
        <span className="metrics-label">Students Reached</span>
        <span className="metrics-desc">Practicing interview skills, coding flowcharts & AI evaluations.</span>
      </div>

      <div className="metrics-card">
        <span className="metrics-number">100%</span>
        <span className="metrics-label">Low-Bandwidth Native</span>
        <span className="metrics-desc">Client-side Web Speech, Piper TTS & low latency edge models.</span>
      </div>

      <div className="metrics-card">
        <span className="metrics-number">Multi-Lingual</span>
        <span className="metrics-label">Indian Regional Accents</span>
        <span className="metrics-desc">Trained voice clones for Hindi, Marathi and Indian English.</span>
      </div>
    </div>
  );
};

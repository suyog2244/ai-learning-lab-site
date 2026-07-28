import React from 'react';
import './Hero.css';

interface HeroProps {
  onExploreClick: () => void;
  onMissionClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onMissionClick }) => {
  return (
    <section id="home" className="hero-root">
      <div className="hero-mesh-background" aria-hidden="true" />
      
      <div className="hero-content">
        <div className="hero-eyebrow-wrapper">
          <span className="hero-eyebrow">NavGurukul Research Unit</span>
          <span className="hero-live-indicator">
            <span className="hero-live-dot" />
            Active Campus Deployment
          </span>
        </div>

        <h1 className="hero-title">
          Building the computational{' '}
          <em>infrastructure for</em> rural intelligence.
        </h1>

        <p className="hero-lead">
          A dedicated research and engineering unit within Navgurukul crafting
          localized AI tools to make world-class education accessible to every
          village in India.
        </p>

        <div className="hero-actions">
          <button
            type="button"
            className="hero-cta-primary"
            onClick={onExploreClick}
          >
            <span>→</span> Explore AI Research & Portfolio
          </button>
          <button
            type="button"
            className="hero-cta-secondary"
            onClick={onMissionClick}
          >
            Our Mission & Commitment
          </button>
        </div>

        <div className="hero-highlights">
          <div className="hero-highlight-item">
            <span className="hero-highlight-val">10 Active AI Tools</span>
            <span className="hero-highlight-lbl">In Production & Testing</span>
          </div>
          <div className="hero-highlight-item">
            <span className="hero-highlight-val">3,000+ Learners</span>
            <span className="hero-highlight-lbl">Across Indian Campuses</span>
          </div>
          <div className="hero-highlight-item">
            <span className="hero-highlight-val">100% Vernacular</span>
            <span className="hero-highlight-lbl">Hindi & Indian Accents</span>
          </div>
        </div>
      </div>
    </section>
  );
};

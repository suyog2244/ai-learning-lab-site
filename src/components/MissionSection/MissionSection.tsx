import React from 'react';
import './MissionSection.css';

export const MissionSection: React.FC = () => {
  return (
    <section id="mission" className="mission-root">
      <div className="mission-grid-layout">
        <span className="mission-label">Our Commitment</span>

        <div className="mission-content-box">
          <h2 className="mission-headline">
            AI should not widen the digital divide — it should bridge it.
          </h2>

          <p className="mission-paragraph">
            By combining cutting-edge language modeling with deep pedagogical insights from the ground, we build tools that meet learners where they are — in their language, their context, and their communities.
          </p>

          <p className="mission-paragraph">
            Our work is rooted in Navgurukul&apos;s mission to bring high-quality technical education to underserved regions. Every system we ship is designed for reliability on low-bandwidth networks, clarity for first-time learners, and scale across India&apos;s diverse linguistic landscape.
          </p>

          <div className="mission-principles-grid">
            <div className="mission-principle-card">
              <span className="mission-principle-num">01</span>
              <span className="mission-principle-title">Bandwidth Resilient</span>
              <span className="mission-principle-desc">
                Client-side WASM models, fallback TTS, and low-latency audio streaming for 2G/3G campus connections.
              </span>
            </div>

            <div className="mission-principle-card">
              <span className="mission-principle-num">02</span>
              <span className="mission-principle-title">Regional Vernacular</span>
              <span className="mission-principle-desc">
                Custom voice clones trained on Indian accents and localized Hindi learning prompt engines.
              </span>
            </div>

            <div className="mission-principle-card">
              <span className="mission-principle-num">03</span>
              <span className="mission-principle-title">Data Transparency</span>
              <span className="mission-principle-desc">
                Centralized analytics tracing student trajectory, placement readiness, and conceptual growth.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

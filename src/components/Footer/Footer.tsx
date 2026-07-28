import React from 'react';
import ngLogo from '../../assets/ng-logo-horizontal.png';
import type { SectionId } from '../Header/Header';
import './Footer.css';

interface FooterProps {
  onNavigate: (section: SectionId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="footer-root">
      <div className="footer-top">
        <div className="footer-brand-group">
          <img src={ngLogo} alt="Navgurukul" className="footer-brand-logo" />
          <h3 className="footer-brand-title">Navgurukul AI Learning Labs</h3>
        </div>

        <nav className="footer-nav-links" aria-label="Footer Navigation">
          <button
            type="button"
            className="footer-link-btn"
            onClick={() => onNavigate('projects')}
          >
            Projects
          </button>
          <button
            type="button"
            className="footer-link-btn"
            onClick={() => onNavigate('team')}
          >
            Team
          </button>
          <button
            type="button"
            className="footer-link-btn"
            onClick={() => onNavigate('blog')}
          >
            Blog
          </button>
          <button
            type="button"
            className="footer-link-btn"
            onClick={() => onNavigate('mission')}
          >
            Mission
          </button>
          <a
            href="https://navgurukul.org"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link-btn"
          >
            Navgurukul.org ↗
          </a>
        </nav>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Navgurukul Foundation for Social Welfare. All rights reserved.</span>
        <span>Empowering Rural Intelligence through Open Source AI</span>
      </div>
    </footer>
  );
};

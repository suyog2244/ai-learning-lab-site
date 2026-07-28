import React, { useState } from 'react';
import ngLogo from '../../assets/ng-logo-horizontal.png';
import './Header.css';

export type SectionId = 'home' | 'projects' | 'team' | 'blog' | 'mission';

interface HeaderProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeSection, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { id: SectionId; label: string }[] = [
    { id: 'projects', label: 'Projects' },
    { id: 'team', label: 'Team & Researchers' },
    { id: 'blog', label: 'Blog' },
    { id: 'mission', label: 'Mission' },
  ];

  const handleNavClick = (id: SectionId) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header className="header-root">
      <div className="header-inner">
        {/* Brand */}
        <button
          type="button"
          className="header-brand"
          onClick={() => handleNavClick('home')}
          aria-label="Navgurukul AI Learning Labs Home"
        >
          <img src={ngLogo} alt="Navgurukul" className="header-brand-logo" />
          <span className="header-brand-divider" aria-hidden="true" />
          <span className="header-brand-name">AI Learning Labs</span>
        </button>

        {/* Desktop Nav */}
        <nav className="header-nav-desktop" aria-label="Main Navigation">
          {navItems.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              className={`header-nav-btn${activeSection === id ? ' active' : ''}`}
              onClick={() => handleNavClick(id)}
            >
              {label}
            </button>
          ))}
          <button
            type="button"
            className="header-cta-btn"
            onClick={() => handleNavClick('projects')}
          >
            Explore AI Tools →
          </button>
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="header-hamburger"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMobileOpen((v) => !v)}
        >
          <span className={`hamburger-line${mobileOpen ? ' open' : ''}`} />
          <span className={`hamburger-line${mobileOpen ? ' open' : ''}`} />
          <span className={`hamburger-line${mobileOpen ? ' open' : ''}`} />
        </button>
      </div>

      {/* Mobile drawer — rendered outside the inner row so it doesn't affect header height */}
      {mobileOpen && (
        <div className="header-mobile-drawer" aria-label="Mobile Navigation">
          {navItems.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              className={`header-mobile-btn${activeSection === id ? ' active' : ''}`}
              onClick={() => handleNavClick(id)}
            >
              {label}
            </button>
          ))}
          <button
            type="button"
            className="header-mobile-cta"
            onClick={() => handleNavClick('projects')}
          >
            Explore AI Tools →
          </button>
        </div>
      )}
    </header>
  );
};

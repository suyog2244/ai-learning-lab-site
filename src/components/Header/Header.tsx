import React, { useState } from 'react';
import './Header.css';

export type SectionId = 'home' | 'projects' | 'team' | 'blog' | 'mission';

interface HeaderProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  onNavigate,
  isDark,
  onToggleTheme,
}) => {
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
          aria-label="NavGurukul AI Learning Labs Home"
        >
          <span className="header-brand-logo-text">
            <span className="brand-nav">Nav</span>
            <span className="brand-gurukul">Gurukul</span>
          </span>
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

          {/* Polska Nutrition Style Sliding Theme Toggle Pill */}
          <button
            type="button"
            className={`header-theme-toggle-switch ${isDark ? 'dark' : 'light'}`}
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            <span className="toggle-switch-slider" />
            <span className="toggle-switch-icon sun">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5"/>
                <line x1="12" y1="1" x2="12" y2="3"/>
                <line x1="12" y1="21" x2="12" y2="23"/>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                <line x1="1" y1="12" x2="3" y2="12"/>
                <line x1="21" y1="12" x2="23" y2="12"/>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
              </svg>
            </span>
            <span className="toggle-switch-icon moon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
            </span>
          </button>

          <button
            type="button"
            className="header-cta-btn"
            onClick={() => handleNavClick('projects')}
          >
            Explore AI Tools →
          </button>
        </nav>

        {/* Mobile Controls Right */}
        <div className="header-mobile-right">
          <button
            type="button"
            className={`header-theme-toggle-switch mobile ${isDark ? 'dark' : 'light'}`}
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            <span className="toggle-switch-slider" />
            <span className="toggle-switch-icon sun">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <circle cx="12" cy="12" r="5"/>
                <line x1="12" y1="1" x2="12" y2="3"/>
                <line x1="12" y1="21" x2="12" y2="23"/>
              </svg>
            </span>
            <span className="toggle-switch-icon moon">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
            </span>
          </button>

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
      </div>

      {/* Mobile drawer */}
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

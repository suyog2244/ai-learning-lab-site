import React, { useEffect } from 'react';
import type { Project } from '../../types/project';
import './ProjectModal.css';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [project]);

  if (!project) return null;

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-group">
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <span className="project-status-pill production">{project.status}</span>
              <span className="project-category-tag">{project.category}</span>
            </div>
            <h2 className="modal-title">{project.name}</h2>
          </div>

          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        <div className="modal-body">
          {/* Summary */}
          <div className="modal-section">
            <h4 className="modal-section-title">Overview & Vision</h4>
            <p className="modal-summary-text">{project.summary}</p>
          </div>

          {/* Official Production Demo Link Only */}
          {project.liveLink && (
            <div className="modal-section">
              <h4 className="modal-section-title">Official Production Demo</h4>
              <div className="modal-links-grid">
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="modal-action-link primary"
                >
                  🚀 Launch Production Demo App ↗
                </a>
              </div>
            </div>
          )}

          {/* Key Features */}
          <div className="modal-section">
            <h4 className="modal-section-title">Key Features & Capabilities</h4>
            <ul className="modal-feature-list">
              {project.features.map((feature, idx) => (
                <li key={idx} className="modal-feature-item">
                  <span className="modal-feature-icon">⚡</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack Specs */}
          <div className="modal-section">
            <h4 className="modal-section-title">Technical Infrastructure Stack</h4>
            <div className="modal-specs-grid">
              {project.llm && (
                <div className="modal-spec-item">
                  <span className="modal-spec-label">LLM / AI Model</span>
                  <span className="modal-spec-value">{project.llm}</span>
                </div>
              )}
              {project.database && (
                <div className="modal-spec-item">
                  <span className="modal-spec-label">Database</span>
                  <span className="modal-spec-value">{project.database}</span>
                </div>
              )}
              {project.frontendHost && (
                <div className="modal-spec-item">
                  <span className="modal-spec-label">Frontend Hosting</span>
                  <span className="modal-spec-value">{project.frontendHost}</span>
                </div>
              )}
              {project.backend && (
                <div className="modal-spec-item">
                  <span className="modal-spec-label">Backend Infrastructure</span>
                  <span className="modal-spec-value">{project.backend}</span>
                </div>
              )}
              {project.userCount && (
                <div className="modal-spec-item">
                  <span className="modal-spec-label">Learner Scale / Reach</span>
                  <span className="modal-spec-value">{project.userCount}</span>
                </div>
              )}
            </div>
          </div>

          {/* Current Development */}
          <div className="modal-section">
            <h4 className="modal-section-title">Current Development & Status</h4>
            <p className="modal-summary-text" style={{ fontSize: '14px' }}>
              {project.currentDev}
            </p>
          </div>

          {project.futureEnhancements && (
            <div className="modal-section">
              <h4 className="modal-section-title">Roadmap & Future Enhancements</h4>
              <p className="modal-summary-text" style={{ fontSize: '14px' }}>
                {project.futureEnhancements}
              </p>
            </div>
          )}

          {project.summaryNotes && (
            <div className="modal-section modal-notes-box">
              <h4 className="modal-section-title">Sprint & Field Notes</h4>
              <p className="modal-summary-text" style={{ fontSize: '13px', margin: 0 }}>
                {project.summaryNotes}
              </p>
            </div>
          )}

          {/* Contributors */}
          <div className="modal-section">
            <h4 className="modal-section-title">Contributors & Researchers</h4>
            <div className="modal-contributors-list">
              {project.contributors.map((person, i) => (
                <span key={i} className="modal-contributor-pill">
                  👤 {person.trim()}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

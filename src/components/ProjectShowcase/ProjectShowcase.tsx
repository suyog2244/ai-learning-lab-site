import React, { useState, useMemo } from 'react';
import type { Project, ProjectStatus, ProjectCategory } from '../../types/project';
import './ProjectShowcase.css';

interface ProjectShowcaseProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

export const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({
  projects,
  onSelectProject,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const categories: ProjectCategory[] = [
    'Voice & Speech',
    'Evaluation & Mentorship',
    'Analytics & Data',
    'Hiring Automation',
    'Core Infrastructure',
  ];

  const statuses: ProjectStatus[] = ['Production', 'Testing', 'In Progress', 'R&D'];

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const matchesSearch =
        searchQuery === '' ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.features.some((f) => f.toLowerCase().includes(searchQuery.toLowerCase())) ||
        p.contributors.some((c) => c.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (p.llm && p.llm.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesStatus =
        statusFilter === 'ALL' || p.status === statusFilter;

      const matchesCategory =
        categoryFilter === 'ALL' || p.category === categoryFilter;

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [projects, searchQuery, statusFilter, categoryFilter]);

  const getStatusClass = (status: ProjectStatus) => {
    switch (status) {
      case 'Production':
        return 'production';
      case 'Testing':
        return 'testing';
      case 'R&D':
        return 'rnd';
      case 'In Progress':
        return 'in-progress';
      default:
        return 'in-progress';
    }
  };

  return (
    <section id="projects" className="showcase-root">
      <div className="showcase-header">
        <span className="showcase-label">Projects Hub</span>
        <h2 className="showcase-title">AI Research & Product Portfolio</h2>
        <p className="showcase-intro">
          Explore our active portfolio across voice recognition, automated mentoring, 
          hiring automation, and unified analytics built for Navgurukul campuses across India.
        </p>
      </div>

      <div className="showcase-controls">
        <div className="showcase-controls-top">
          <div className="showcase-search-wrapper">
            <svg
              className="showcase-search-icon"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              className="showcase-search-input"
              placeholder="Search by project name, features, tech stack, or contributors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                type="button"
                className="showcase-search-clear"
                onClick={() => setSearchQuery('')}
              >
                ✕
              </button>
            )}
          </div>

          <div className="showcase-view-switch">
            <button
              type="button"
              className={`showcase-view-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
              title="Grid View"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3 3h8v8H3zm10 0h8v8h-8zM3 13h8v8H3zm10 0h8v8h-8z" />
              </svg>
              Grid View
            </button>
            <button
              type="button"
              className={`showcase-view-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
              title="List View"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z" />
              </svg>
              List View
            </button>
          </div>
        </div>

        {/* Filter Categories */}
        <div className="showcase-filters-group">
          <span className="showcase-filter-heading">Category:</span>
          <button
            type="button"
            className={`showcase-filter-chip ${categoryFilter === 'ALL' ? 'active' : ''}`}
            onClick={() => setCategoryFilter('ALL')}
          >
            All Categories ({projects.length})
          </button>
          {categories.map((cat) => {
            const count = projects.filter((p) => p.category === cat).length;
            if (count === 0) return null;
            return (
              <button
                key={cat}
                type="button"
                className={`showcase-filter-chip ${categoryFilter === cat ? 'active' : ''}`}
                onClick={() => setCategoryFilter(cat)}
              >
                {cat} <span className="chip-count">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Filter Status */}
        <div className="showcase-filters-group">
          <span className="showcase-filter-heading">Status:</span>
          <button
            type="button"
            className={`showcase-filter-chip ${statusFilter === 'ALL' ? 'active' : ''}`}
            onClick={() => setStatusFilter('ALL')}
          >
            All Statuses
          </button>
          {statuses.map((st) => {
            const count = projects.filter((p) => p.status === st).length;
            if (count === 0) return null;
            return (
              <button
                key={st}
                type="button"
                className={`showcase-filter-chip ${statusFilter === st ? 'active' : ''}`}
                onClick={() => setStatusFilter(st)}
              >
                {st} <span className="chip-count">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="showcase-empty">
          <div className="showcase-empty-icon">🔍</div>
          <h3>No matching projects found</h3>
          <p>We couldn&apos;t find any project matching your query &quot;{searchQuery}&quot;.</p>
          <button
            type="button"
            className="showcase-filter-chip active"
            style={{ marginTop: '16px' }}
            onClick={() => {
              setSearchQuery('');
              setStatusFilter('ALL');
              setCategoryFilter('ALL');
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className={`showcase-grid ${viewMode === 'list' ? 'list-view' : ''}`}>
          {filteredProjects.map((project) => (
            <article 
              key={project.id} 
              className="project-card-item"
              onClick={() => onSelectProject(project)}
            >
              <div className="project-card-top">
                <div className="project-card-meta">
                  <span
                    className={`project-status-pill ${getStatusClass(
                      project.status
                    )}`}
                  >
                    <span className="status-pulse-dot" />
                    {project.status}
                  </span>
                  <span className="project-category-tag">{project.category}</span>
                </div>

                <h3 className="project-card-title">{project.name}</h3>
                <p className="project-card-summary">{project.summary}</p>

                {/* Key features */}
                <div className="project-features-list">
                  {project.features.slice(0, 3).map((feat, i) => (
                    <span key={i} className="project-feature-chip">
                      ⚡ {feat}
                    </span>
                  ))}
                  {project.features.length > 3 && (
                    <span className="project-feature-chip opacity-75">
                      +{project.features.length - 3} more
                    </span>
                  )}
                </div>

                {/* Tech Badges */}
                <div className="project-tech-stack">
                  {project.llm && (
                    <span className="project-tech-badge">LLM: {project.llm}</span>
                  )}
                  {project.database && (
                    <span className="project-tech-badge">DB: {project.database}</span>
                  )}
                  {project.frontendHost && (
                    <span className="project-tech-badge">Host: {project.frontendHost}</span>
                  )}
                </div>
              </div>

              <div className="project-card-actions">
                <div style={{ display: 'flex', gap: '10px', width: '100%', justifyContent: 'space-between', alignItems: 'center' }}>
                  {project.liveLink ? (
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link-demo"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Live App Demo ↗
                    </a>
                  ) : (
                    <span className="project-dev-tag">Internal Deployment</span>
                  )}

                  <button
                    type="button"
                    className="project-details-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProject(project);
                    }}
                  >
                    View Project Insights →
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

import React, { useState, useMemo } from 'react';
import type { TeamMember } from '../../types/project';
import './TeamSection.css';

interface TeamSectionProps {
  teamMembers: TeamMember[];
}

const getGradientByName = (name: string): [string, string] => {
  const gradients: [string, string][] = [
    ['#1b4d3e', '#0f766e'],
    ['#0284c7', '#0369a1'],
    ['#3b82f6', '#1d4ed8'],
    ['#6366f1', '#4338ca'],
    ['#8b5cf6', '#6d28d9'],
    ['#059669', '#047857'],
    ['#d97706', '#b45309'],
    ['#0d9488', '#115e59']
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % gradients.length;
  return gradients[index];
};

const AvatarBadge: React.FC<{ name: string; avatarUrl?: string }> = ({ name, avatarUrl }) => {
  const [imgError, setImgError] = useState(false);

  const isRealPhoto = avatarUrl && 
    avatarUrl.trim() !== '' && 
    !avatarUrl.includes('dicebear') && 
    !avatarUrl.includes('placeholder') &&
    (avatarUrl.startsWith('http://') || avatarUrl.startsWith('https://') || avatarUrl.startsWith('/'));

  if (isRealPhoto && !imgError) {
    return (
      <img
        src={avatarUrl}
        alt={name}
        className="team-avatar-img"
        loading="lazy"
        onError={() => setImgError(true)}
      />
    );
  }

  const [color1, color2] = getGradientByName(name);
  const gradId = `avatar-grad-${name.replace(/[^a-zA-Z0-9]/g, '')}`;

  return (
    <svg className="team-avatar-img" viewBox="0 0 64 64" width="64" height="64" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={color1} />
          <stop offset="100%" stopColor={color2} />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="32" fill={`url(#${gradId})`} />
      {/* Executive Silhouette User Avatar */}
      <circle cx="32" cy="24" r="11" fill="rgba(255, 255, 255, 0.95)" />
      <path
        d="M 14 56 C 14 43, 21 38, 32 38 C 43 38, 50 43, 50 56 Z"
        fill="rgba(255, 255, 255, 0.95)"
      />
    </svg>
  );
};

export const TeamSection: React.FC<TeamSectionProps> = ({ teamMembers }) => {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  const categories = ['ALL', 'Leadership', 'AI & Voice', 'Pedagogy & Evaluation', 'Field & Infrastructure'];

  const filteredTeam = useMemo(() => {
    if (activeCategory === 'ALL') return teamMembers;
    return teamMembers.filter((m) => m.category === activeCategory);
  }, [teamMembers, activeCategory]);

  return (
    <section id="team" className="team-root">
      <div className="team-header">
        <div className="team-title-group">
          <span className="team-label">Our Team Roster</span>
          <h2 className="team-title">Researchers, Engineers & Educators</h2>
          <p className="team-intro">
            A multi-disciplinary team of {teamMembers.length} researchers, full-stack engineers, 
            pedagogical leads, and campus operators crafting AI tools across Navgurukul campuses.
          </p>
        </div>

        <div className="team-filter-bar">
          {categories.map((cat) => {
            const count = cat === 'ALL' 
              ? teamMembers.length 
              : teamMembers.filter((m) => m.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                className={`team-filter-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat} <span className="team-count-badge">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="team-grid-layout">
        {filteredTeam.map((member) => (
          <article key={member.name} className="team-member-card">
            <div className="team-member-top">
              <div className="team-avatar-circle">
                <AvatarBadge name={member.name} avatarUrl={member.avatarUrl} />
              </div>
              {member.campusLocation && (
                <span className="team-location-badge">📍 {member.campusLocation}</span>
              )}
            </div>

            <h3 className="team-member-name">{member.name}</h3>
            <p className="team-member-role">{member.role}</p>
            <p className="team-member-bio">{member.bio}</p>

            <div className="team-member-projects">
              <span className="team-projects-label">Projects:</span>
              {member.projectsContributed.map((proj, i) => (
                <span key={i} className="team-project-chip">
                  {proj}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

import React, { useState, useMemo } from 'react';
import type { TeamMember } from '../../types/project';
import './TeamSection.css';

interface TeamSectionProps {
  teamMembers: TeamMember[];
}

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
                {member.name.charAt(0)}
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

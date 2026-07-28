import { useState, useEffect } from 'react';
import { Header } from './components/Header/Header';
import type { SectionId } from './components/Header/Header';
import { Hero } from './components/Hero/Hero';
import { MetricsBanner } from './components/MetricsBanner/MetricsBanner';
import { ProjectShowcase } from './components/ProjectShowcase/ProjectShowcase';
import { ProjectModal } from './components/ProjectModal/ProjectModal';
import { TeamSection } from './components/TeamSection/TeamSection';
import { BlogSection } from './components/BlogSection/BlogSection';
import { MissionSection } from './components/MissionSection/MissionSection';
import { Footer } from './components/Footer/Footer';

import { projectsData, teamMembersData, blogPostsData } from './data/projectsData';
import type { Project } from './types/project';

import './App.css';

export function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = localStorage.getItem('ng_theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('ng_theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('ng_theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const scrollTo = (sectionId: SectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections: SectionId[] = ['home', 'projects', 'team', 'blog', 'mission'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app-container">
      <Header
        activeSection={activeSection}
        onNavigate={scrollTo}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      <div className="site-wrapper">
        <main>
          <Hero
            onExploreClick={() => scrollTo('projects')}
            onMissionClick={() => scrollTo('mission')}
          />

          <MetricsBanner />

          <ProjectShowcase
            projects={projectsData}
            onSelectProject={(project) => setSelectedProject(project)}
          />

          <TeamSection teamMembers={teamMembersData} />

          <BlogSection posts={blogPostsData} />

          <MissionSection />
        </main>

        <Footer onNavigate={scrollTo} />
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

export default App;

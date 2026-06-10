import { useEffect, useRef, useState } from 'react'
import ngLogo from './assets/ng-logo-horizontal.png'
import './App.css'

type Section = 'home' | 'projects' | 'team' | 'blog' | 'mission'

const projects = [
  {
    title: 'Village Tutor',
    description:
      'A multilingual AI tutor tuned for low-bandwidth classrooms, helping students practice coding concepts in Hindi and regional languages.',
    status: 'In progress',
  },
  {
    title: 'Curriculum Copilot',
    description:
      'An assistant for instructors to adapt Navgurukul lesson plans to local context while preserving learning outcomes.',
    status: 'Research',
  },
  {
    title: 'Offline Speech Kit',
    description:
      'On-device speech recognition and synthesis for learners without reliable internet access.',
    status: 'Prototype',
  },
]

const team = [
  {
    name: 'Priya Sharma',
    role: 'Research Lead',
    bio: 'Works on language models for Indian languages and pedagogical evaluation.',
  },
  {
    name: 'Arjun Mehta',
    role: 'Engineering Lead',
    bio: 'Builds the infrastructure that keeps AI tools fast on modest hardware.',
  },
  {
    name: 'Sneha Reddy',
    role: 'Learning Designer',
    bio: 'Bridges classroom feedback from Navgurukul campuses into product decisions.',
  },
  {
    name: 'Rahul Das',
    role: 'Field Engineer',
    bio: 'Deploys and tests systems directly with students in rural campuses.',
  },
]

const blogPosts = [
  {
    title: 'Designing AI tutors for low-bandwidth classrooms',
    date: 'May 12, 2026',
    excerpt:
      'What we learned deploying conversational learning tools across Navgurukul campuses with intermittent connectivity.',
  },
  {
    title: 'Why regional language support matters in ed-tech',
    date: 'April 3, 2026',
    excerpt:
      'A field report on building evaluation pipelines for Hindi and Marathi learning assistants.',
  },
  {
    title: 'Notes from our first offline speech prototype',
    date: 'March 18, 2026',
    excerpt:
      'Early results from running speech recognition entirely on student laptops without cloud access.',
  },
]

const navItems: { id: Section; label: string }[] = [
  { id: 'projects', label: 'Projects' },
  { id: 'team', label: 'Team' },
  { id: 'blog', label: 'Blog' },
  { id: 'mission', label: 'Mission' },
]

function App() {
  const [activeSection, setActiveSection] = useState<Section>('home')
  const sectionRefs = {
    home: useRef<HTMLElement>(null),
    projects: useRef<HTMLElement>(null),
    team: useRef<HTMLElement>(null),
    blog: useRef<HTMLElement>(null),
    mission: useRef<HTMLElement>(null),
  }

  const scrollTo = (section: Section) => {
    sectionRefs[section].current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id as Section)
          }
        })
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 },
    )

    Object.values(sectionRefs).forEach((ref) => {
      if (ref.current) observer.observe(ref.current)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div className="site">
      <header className="header">
        <button type="button" className="brand" onClick={() => scrollTo('home')}>
          <img src={ngLogo} alt="Navgurukul" className="brand-logo" />
          <span className="brand-divider" aria-hidden="true" />
          <span className="brand-name">AI Learning Labs</span>
        </button>
        <nav className="nav" aria-label="Main">
          {navItems.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              className={`nav-btn${activeSection === id ? ' active' : ''}`}
              aria-current={activeSection === id ? 'true' : undefined}
              onClick={() => scrollTo(id)}
            >
              {label}
            </button>
          ))}
        </nav>
      </header>

      <main>
        <section ref={sectionRefs.home} id="home" className="hero">
          <p className="hero-eyebrow">Navgurukul Research Unit</p>
          <h1 className="hero-title">
            Building the computational{' '}
            <em>infrastructure for</em> rural intelligence.
          </h1>
          <p className="hero-lead">
            A dedicated research and engineering unit within Navgurukul crafting
            localized AI tools to make world-class education accessible to every
            village in India.
          </p>
          <button
            type="button"
            className="cta"
            onClick={() => scrollTo('projects')}
          >
            <span aria-hidden="true">→</span> View our research
          </button>
        </section>

        <section ref={sectionRefs.projects} id="projects" className="section">
          <p className="section-label">Projects</p>
          <div className="section-body">
            <p className="section-intro">
              Active research and engineering efforts across language, learning,
              and infrastructure. Placeholder content — details coming soon.
            </p>
            <ul className="project-list">
              {projects.map((project) => (
                <li key={project.title} className="project-card card">
                  <div className="project-card-header">
                    <h2>{project.title}</h2>
                    <span className="project-status">{project.status}</span>
                  </div>
                  <p>{project.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section ref={sectionRefs.team} id="team" className="section">
          <p className="section-label">Team</p>
          <div className="section-body">
            <p className="section-intro">
              Researchers, engineers, and educators working from Navgurukul
              campuses across India. Names and roles below are placeholders.
            </p>
            <ul className="team-grid">
              {team.map((member) => (
                <li key={member.name} className="team-card card">
                  <div className="team-avatar" aria-hidden="true" />
                  <h2>{member.name}</h2>
                  <p className="team-role">{member.role}</p>
                  <p className="team-bio">{member.bio}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section ref={sectionRefs.blog} id="blog" className="section">
          <p className="section-label">Blog</p>
          <div className="section-body">
            <p className="section-intro">
              Updates from the lab — research notes, field reports, and
              engineering write-ups. Placeholder posts below.
            </p>
            <ul className="blog-list">
              {blogPosts.map((post) => (
                <li key={post.title} className="blog-card card">
                  <time className="blog-date" dateTime={post.date}>
                    {post.date}
                  </time>
                  <h2>{post.title}</h2>
                  <p>{post.excerpt}</p>
                  <button type="button" className="blog-link">
                    Read more <span aria-hidden="true">→</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section ref={sectionRefs.mission} id="mission" className="section">
          <p className="section-label">Our commitment</p>
          <div className="section-body commitment-body">
            <p>
              We believe that artificial intelligence should not widen the
              digital divide, but bridge it. By combining cutting-edge language
              modeling with deep pedagogical insights from the ground, we build
              tools that meet learners where they are — in their language, their
              context, and their communities.
            </p>
            <p>
              Our work is rooted in Navgurukul&apos;s mission to bring
              high-quality technical education to underserved regions. Every
              system we ship is designed for reliability on low-bandwidth
              networks, clarity for first-time learners, and scale across India&apos;s
              diverse linguistic landscape.
            </p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-brand">
          <img src={ngLogo} alt="" className="footer-logo" aria-hidden="true" />
          <p className="footer-text">AI Learning Labs</p>
        </div>
        <p className="footer-text">© 2026 Navgurukul</p>
      </footer>
    </div>
  )
}

export default App

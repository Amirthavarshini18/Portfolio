import { useEffect, useRef } from 'react'

const projects = [
  {
    icon: 'fas fa-crosshairs',
    title: 'ThreatSIM',
    subtitle: 'Security Detection Validation Platform',
    desc: 'A Security-as-Code solution that simulates cyberattacks to validate SIEM, IDS/IPS, WAF, monitoring tools, and alerting pipelines using a modular attack framework, YAML-based detection engine, event streaming architecture, risk scoring system, and CI/CD-integrated security testing workflow.',
    tags: ['Golang', 'PostgreSQL', 'YAML', 'Docker', 'REST APIs', 'WebSockets', 'GitHub Actions'],
    github: 'https://github.com/Amirthavarshini18',
    demo: '#',
    featured: true,
  },
  {
    icon: 'fas fa-water',
    title: 'Aqua Alert',
    subtitle: 'IoT Health Monitoring System',
    desc: 'A lightweight IoT-based application connecting water quality sensors, Water Sentinels, and health workers with District Health Officers for proactive health monitoring. Uses AI/ML to predict early disease outbreaks, with real-time SMS alerts, offline support with sync, and multilingual community awareness guides.',
    tags: ['Python', 'Django', 'Leaflet.js', 'SQLite', 'IndexedDB', 'FrappeCharts', 'HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/Amirthavarshini18',
    demo: '#',
    featured: false,
  },
  {
    icon: 'fas fa-brain',
    title: 'Sentiment Analysis',
    subtitle: 'AI Text Classification System',
    desc: 'A Python-based AI solution that automatically classifies text as positive, negative, or neutral — helping businesses and individuals make data-driven decisions. Useful for social media monitoring, content analysis, and quickly understanding opinions and emotions from text.',
    tags: ['Python', 'MongoDB', 'HTML', 'CSS'],
    github: 'https://github.com/Amirthavarshini18',
    demo: '#',
    featured: false,
  },
  {
    icon: 'fas fa-seedling',
    title: 'Farm2Basket',
    subtitle: 'D2C based Web Application',
    desc: 'A platform that connects farmers directly with consumers, cutting out middlemen to ensure fair prices for farmers and fresh, affordable produce for buyers. Empowers farmers with direct market access, pricing transparency, logistics support, digital tools, and demand insights.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/Amirthavarshini18',
    demo: '#',
    featured: false,
  },
  {
    icon: 'fas fa-book-open',
    title: 'DiaryCraft',
    subtitle: 'Smart Digital Diary',
    desc: 'A smart digital diary application that enables users to capture thoughts, track moods, and reflect on daily experiences through a clean, interactive journaling interface with rich text support and personal insights.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/Amirthavarshini18/DiaryCraft',
    demo: '#',
    featured: false,
  },
  {
    icon: 'fas fa-head-side-virus',
    title: 'NeuroScope',
    subtitle: 'AI Emotionally Adaptive Productivity System',
    desc: 'An AI-powered system (NeuroNudge) that analyzes text to infer emotional states — fatigue, anxiety, low mood, motivation, overwhelm — and returns personalized productivity recommendations. Features multi-label classification using TF-IDF, transformer fine-tuning (DistilBERT), and a rule-based nudge policy engine.',
    tags: ['Python', 'FastAPI', 'DistilBERT', 'TF-IDF', 'HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/Amirthavarshini18/NeuroScope',
    demo: '#',
    featured: false,
  },
]

export default function Projects() {
  const refs = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('visible'), i * 120)
          observer.unobserve(e.target)
        }
      })
    }, { threshold: 0.08 })
    refs.current.forEach(el => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Projects</span>
          <h2 className="section-title">What I've Built</h2>
        </div>
        <div className="projects-grid">
          {projects.map((p, i) => (
            <div
              key={i}
              className={`project-card glass-card reveal${p.featured ? ' featured' : ''}`}
              ref={el => refs.current[i] = el}
            >
              {p.featured && <div className="project-featured-badge">Featured</div>}
              <div className="project-top">
                <div className="project-icon"><i className={p.icon} /></div>
                <div className="project-links">
                  <a href={p.github} title="GitHub" target="_blank" rel="noopener noreferrer">
                    <i className="fab fa-github" />
                  </a>
                  <a href={p.demo} title="Live Demo" target="_blank" rel="noopener noreferrer">
                    <i className="fas fa-external-link-alt" />
                  </a>
                </div>
              </div>
              <div className="project-title-wrap">
                <h3 className="project-title">{p.title}</h3>
                <span className="project-subtitle">{p.subtitle}</span>
              </div>
              <p className="project-desc">{p.desc}</p>
              <div className="project-tags">
                {p.tags.map(t => <span key={t} className="tag-sm">{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import { useEffect, useRef } from 'react'

const experiences = [
  {
    role: 'Full-Stack Developer Intern',
    company: 'Tech Company Name',
    date: '2024 – Present',
    points: [
      'Built and maintained REST APIs using Spring Boot',
      'Developed responsive React dashboards with real-time data',
      'Improved system performance by 40% through caching strategies',
    ],
    tags: ['Spring Boot','React','MySQL'],
  },
  {
    role: 'Open Source Contributor',
    company: 'GitHub Projects',
    date: '2023 – Present',
    points: [
      'Contributed bug fixes and features to multiple repositories',
      'Reviewed and merged pull requests for community projects',
    ],
    tags: ['Git','Open Source'],
  },
]

export default function Experience() {
  const refs = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target) }
      })
    }, { threshold: 0.12 })
    refs.current.forEach(el => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="experience" className="experience section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Experience</span>
          <h2 className="section-title">My Journey</h2>
        </div>
        <div className="timeline">
          {experiences.map((exp, i) => (
            <div key={i} className="timeline-item reveal" ref={el => refs.current[i] = el}>
              <div className="timeline-dot" />
              <div className="timeline-card glass-card">
                <div className="tl-header">
                  <div>
                    <h3 className="tl-role">{exp.role}</h3>
                    <span className="tl-company">{exp.company}</span>
                  </div>
                  <span className="tl-date">{exp.date}</span>
                </div>
                <ul className="tl-points">
                  {exp.points.map((p, j) => <li key={j}>{p}</li>)}
                </ul>
                <div className="tl-tags">
                  {exp.tags.map(t => <span key={t} className="tag-sm">{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
